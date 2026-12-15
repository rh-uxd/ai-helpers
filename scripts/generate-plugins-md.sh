#!/usr/bin/env bash
# Generates PLUGINS.md, updates README.md plugin table and badge counts, updates
# CONTRIBUTING-SKILLS.md plugin table and good names section, and generates all
# plugin READMEs from plugin.json.
#
# Run: bash scripts/generate-plugins-md.sh

set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

command -v python3 >/dev/null 2>&1 || { echo "Error: python3 is required for JSON parsing in this script." >&2; exit 1; }

OUTPUT="PLUGINS.md"

###############################################################################
# Helper functions
###############################################################################

# Convert kebab-case name to Display Name (Title Case with abbreviation fixes)
to_display_name() {
  echo "$1" | tr '-' ' ' | awk '{
    for(i=1;i<=NF;i++) {
      $i=toupper(substr($i,1,1))substr($i,2)
      if ($i == "Pf") $i = "PF"
      if ($i == "Css") $i = "CSS"
      if ($i == "Pr") $i = "PR"
      if ($i == "Api") $i = "API"
      if ($i == "A11y") $i = "Accessibility"
      if ($i == "Ai") $i = "AI"
      if ($i == "Ui") $i = "UI"
      if ($i == "Mcp") $i = "MCP"
      if ($i == "Uxd") $i = "UXD"
      if ($i == "Patternfly") $i = "PatternFly"
    }
    print
  }'
}

# Extract "description" from YAML frontmatter (between --- delimiters)
get_frontmatter_desc() {
  local file="$1"
  local frontmatter desc_line desc
  frontmatter=$(sed -n '/^---$/,/^---$/p' "$file")
  desc_line=$(echo "$frontmatter" | grep '^description:')
  [ -z "$desc_line" ] && return
  desc=$(echo "$desc_line" | sed 's/^description: *//')
  if [ "$desc" = ">-" ] || [ "$desc" = ">" ] || [ "$desc" = "|" ] || [ "$desc" = "|-" ]; then
    desc=$(echo "$frontmatter" | sed -n '/^description:/,/^[a-zA-Z_-]*:\|^---$/{ /^description:/d; /^[a-zA-Z_-]*:/d; /^---$/d; p; }' | sed 's/^  *//' | tr '\n' ' ' | sed 's/ *$//')
  fi
  echo "$desc"
}

# Fallback: first non-empty line after frontmatter
get_first_line_desc() {
  local file="$1"
  if head -1 "$file" | grep -q '^---$'; then
    sed -n '/^---$/,/^---$/!p' "$file" | sed '/^$/d' | head -1
  else
    sed '/^$/d' "$file" | head -1
  fi
}

get_description() {
  local file="$1"
  local desc
  desc=$(get_frontmatter_desc "$file")
  if [ -z "$desc" ]; then
    desc=$(get_first_line_desc "$file")
  fi
  echo "$desc"
}

# Read a simple single-line metadata field from skill frontmatter.
get_frontmatter_field() {
  local file="$1"
  local field="$2"
  sed -n '/^---$/,/^---$/p' "$file" | sed -n "s/^${field}: *//p" | head -1 | sed 's/^"//;s/"$//'
}

# Return a short summary from a markdown section when explicit metadata is absent.
# The optional trailing s supports legacy singular headings too.
get_section_summary() {
  local file="$1"
  local heading="$2"
  python3 - "$file" "$heading" <<'PY'
import pathlib
import re
import sys

path = pathlib.Path(sys.argv[1])
heading = re.escape(sys.argv[2])
section = re.compile(rf"^##+ {heading}s?(?:\s|$)")
next_section = re.compile(r"^##+ ")
parts = []
found = False

for raw_line in path.read_text(encoding="utf-8").splitlines():
    if section.match(raw_line):
        found = True
        continue
    if found and next_section.match(raw_line):
        break
    if found and raw_line.strip():
        line = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", raw_line)
        line = re.sub(r"[|`*_]", "", line)
        line = re.sub(r"^[-# ]+", "", line)
        if not line.startswith("---"):
            parts.append(line)

summary = re.sub(r"\s+", " ", " ".join(parts)).strip()
if len(summary) > 96:
    summary = summary[:93] + "..."
print(summary)
PY
}

get_skill_audience() {
  local skill_file="$1"
  local plugin_dir="$2"
  local category="$3"
  local value
  value=$(get_frontmatter_field "$skill_file" "audience")
  if [ -n "$value" ]; then
    echo "$value"
  elif [ "$category" = "workshop" ]; then
    echo "Contributors and maintainers"
  elif [[ "$plugin_dir" == *"patternfly"* ]]; then
    echo "PatternFly designers and developers"
  else
    echo "UXD practitioners"
  fi
}

get_skill_inputs() {
  local skill_file="$1"
  local value
  value=$(get_frontmatter_field "$skill_file" "inputs")
  [ -n "$value" ] || value=$(get_section_summary "$skill_file" "Input")
  [ -n "$value" ] || value="Task context"
  echo "$value" | tr '|' ' '
}

get_skill_outputs() {
  local skill_file="$1"
  local value
  value=$(get_frontmatter_field "$skill_file" "outputs")
  [ -n "$value" ] || value=$(get_section_summary "$skill_file" "Output")
  [ -n "$value" ] || value="Structured result"
  echo "$value" | tr '|' ' '
}

# Classifies prompt footprint from words in the skill and its colocated references.
# This is a relative comparison metric, not a model billing estimate.
get_skill_token_cost() {
  local skill_dir="$1"
  local words tokens size
  words=$(python3 - "$skill_dir" <<'PY'
import pathlib
import re
import sys

root = pathlib.Path(sys.argv[1])
count = 0
for path in sorted(root.rglob("*")):
    relative = path.relative_to(root)
    if relative.parts and relative.parts[0] == "eval":
        continue
    if path.is_file() and path.suffix in {".md", ".yaml", ".yml"}:
        count += len(re.findall(r"\S+", path.read_text(encoding="utf-8")))
print(count)
PY
  )
  words=${words:-0}
  tokens=$(( (words * 13 + 9) / 10 ))
  if [ "$tokens" -le 1000 ]; then size="S";
  elif [ "$tokens" -le 3000 ]; then size="M";
  elif [ "$tokens" -le 10000 ]; then size="L";
  else size="XL"; fi
  echo "$size"
}

# First sentence only for table display
get_desc_first_sentence() {
  local desc="$1"
  desc="${desc#\"}"
  desc="${desc%\"}"
  echo "$desc" | sed 's/\([.]\) .*/\1/'
}

# Read a string field from plugin.json (returns empty string if field missing)
get_plugin_json_field() {
  local plugin_dir="${1%/}"
  local field="$2"
  local json="$plugin_dir/.claude-plugin/plugin.json"
  [ -f "$json" ] || return 0
  grep "\"$field\"" "$json" 2>/dev/null | head -1 | sed "s/.*\"$field\": *\"//;s/\"[,]*//" || true
}

get_plugin_desc() {
  local plugin_dir="$1"
  get_plugin_json_field "$plugin_dir" "description"
}

is_listed() {
  local plugin="$1"
  grep -q "\"name\": *\"$plugin\"" .claude-plugin/marketplace.json 2>/dev/null
}

# Plugins that exist in marketplace.json for dependency resolution
# but should not appear in consumer-facing tables (README, CONTRIBUTING-SKILLS)
INFRA_PLUGINS="pf-mcp"

is_infra() {
  local plugin="$1"
  echo "$INFRA_PLUGINS" | grep -qw "$plugin"
}

# Generate markdown sources list from plugin.json sources array
get_plugin_sources_md() {
  local plugin_dir="${1%/}"
  local json="$plugin_dir/.claude-plugin/plugin.json"
  [ -f "$json" ] || return
  local in_sources=false
  while IFS= read -r line; do
    if [[ "$line" == *'"sources"'* ]]; then
      in_sources=true
      continue
    fi
    if [ "$in_sources" = true ]; then
      if [[ "$line" == *']'* ]]; then
        break
      fi
      local name url
      name=$(echo "$line" | sed -n 's/.*"name": *"\([^"]*\)".*/\1/p')
      url=$(echo "$line" | sed -n 's/.*"url": *"\([^"]*\)".*/\1/p')
      if [ -n "$name" ] && [ -n "$url" ]; then
        echo "- [$name]($url)"
      fi
    fi
  done < "$json"
}

# Get first N skill names from a plugin as comma-separated backtick list
get_example_skills() {
  local plugin_dir="$1"
  local max="${2:-3}"
  local result=""
  local count=0
  if [ -d "${plugin_dir}skills" ]; then
    for skill_dir in "${plugin_dir}skills"/*/; do
      [ -d "$skill_dir" ] || continue
      [ -f "${skill_dir}SKILL.md" ] || continue
      local skill_name
      skill_name=$(basename "$skill_dir")
      if [ $count -gt 0 ]; then result="$result, "; fi
      result="${result}\`${skill_name}\`"
      count=$((count + 1))
      [ "$count" -ge "$max" ] && break
    done
  fi
  echo "$result"
}

# Replace content between BEGIN/END markers in a file
# Usage: update_between_markers FILE "MARKER_NAME" "NEW_CONTENT"
update_between_markers() {
  local file="$1"
  local marker="$2"
  local content="$3"
  local begin_marker="<!-- BEGIN ${marker} -->"
  local end_marker="<!-- END ${marker} -->"

  [ -f "$file" ] || { echo "Warning: $file not found"; return; }

  local tmpfile
  tmpfile=$(mktemp)
  local in_block=false
  local replaced=false

  while IFS= read -r line; do
    if [[ "$line" == "$begin_marker" ]]; then
      echo "$line" >> "$tmpfile"
      echo "$content" >> "$tmpfile"
      in_block=true
      replaced=true
    elif [[ "$line" == "$end_marker" ]]; then
      echo "$line" >> "$tmpfile"
      in_block=false
    elif [ "$in_block" = false ]; then
      echo "$line" >> "$tmpfile"
    fi
  done < "$file"

  if [ "$replaced" = true ]; then
    mv "$tmpfile" "$file"
  else
    rm -f "$tmpfile"
    echo "Warning: no $begin_marker markers found in $file"
  fi
}

###############################################################################
# Step 1: Generate PLUGINS.md (full file)
###############################################################################

total_skills=0
eval_skills=0
consumer_total=0
consumer_eval=0
workshop_total=0
workshop_eval=0

{
  cat <<'HEADER'
# Available Plugins

Quick reference of all plugins and what they contain. This file is auto-generated — do not edit manually.

## Table of Contents

HEADER

  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    desc=$(get_plugin_desc "$plugin_dir")
    echo "- [${plugin}](#${plugin}) — ${desc}"
  done

  echo ""
  echo "---"
  echo ""

  first_plugin=true
  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    desc=$(get_plugin_desc "$plugin_dir")
    plugin_category=$(get_plugin_json_field "$plugin_dir" "category")

    if [ "$first_plugin" = true ]; then
      first_plugin=false
    else
      echo ""
      echo "<br>"
      echo ""
    fi

    echo "### ${plugin}"
    echo ""
    echo "${desc}"
    echo ""

    has_workflows=false
    if [ -d "${plugin_dir}workflows" ]; then
      for workflow_dir in "${plugin_dir}workflows"/*/; do
        [ -d "$workflow_dir" ] || continue
        workflow_file="${workflow_dir}SKILL.md"
        [ -f "$workflow_file" ] || continue
        if [ "$has_workflows" = false ]; then
          echo "<table>"
          echo "<tr><th>Workflow</th><th>Description</th><th>Eval</th></tr>"
          has_workflows=true
        fi
        workflow_name=$(basename "$workflow_dir")
        workflow_desc=$(get_description "$workflow_file")
        short_desc=$(get_desc_first_sentence "$workflow_desc")
        workflow_eval="—"
        [ -f "${workflow_dir}eval/eval.yaml" ] && workflow_eval="stable"
        echo "<tr><td nowrap><code>${workflow_name}</code></td><td>${short_desc}</td><td>${workflow_eval}</td></tr>"
      done
      if [ "$has_workflows" = true ]; then echo "</table>"; fi
    fi

    has_skills=false
    if [ -d "${plugin_dir}skills" ]; then
      for skill_dir in "${plugin_dir}skills"/*/; do
        [ -d "$skill_dir" ] || continue
        skill_file="${skill_dir}SKILL.md"
        [ -f "$skill_file" ] || continue
        if [ "$has_skills" = false ]; then
          if [ "$has_workflows" = true ]; then echo ""; fi
          echo "<table>"
          echo "<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>"
          has_skills=true
        fi
        skill_name=$(basename "$skill_dir")
        skill_desc=$(get_description "$skill_file")
        short_desc=$(get_desc_first_sentence "$skill_desc")
        eval_status="—"
        if [ -f "${skill_dir}eval/eval.yaml" ]; then
          eval_status="stable"
          eval_skills=$((eval_skills + 1))
          [ "$plugin_category" = "workshop" ] && workshop_eval=$((workshop_eval + 1)) || consumer_eval=$((consumer_eval + 1))
        fi
        total_skills=$((total_skills + 1))
        [ "$plugin_category" = "workshop" ] && workshop_total=$((workshop_total + 1)) || consumer_total=$((consumer_total + 1))
        echo "<tr><td nowrap><code>${skill_name}</code></td><td>${short_desc}</td><td>${eval_status}</td></tr>"
      done
      echo "</table>"
    fi

    has_agents=false
    if [ -d "${plugin_dir}agents" ]; then
      agent_files=()
      for f in "${plugin_dir}agents"/*.md; do
        [ -f "$f" ] && agent_files+=("$f")
      done
      for d in "${plugin_dir}agents"/*/; do
        [ -d "$d" ] || continue
        dname=$(basename "$d")
        [ -f "${d}${dname}.md" ] && agent_files+=("${d}${dname}.md")
      done
      for agent_file in "${agent_files[@]}"; do
        if [ "$has_agents" = false ]; then
          if [ "$has_skills" = true ] || [ "$has_workflows" = true ]; then echo ""; fi
          echo "<table>"
          echo "<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>"
          has_agents=true
        fi
        agent_name=$(basename "$agent_file" .md)
        agent_desc=$(get_description "$agent_file")
        short_desc=$(get_desc_first_sentence "$agent_desc")
        agent_eval="—"
        agent_dir=$(dirname "$agent_file")
        [ -f "${agent_dir}/eval/eval.yaml" ] && agent_eval="stable"
        [ -f "${agent_dir}/${agent_name}/eval/eval.yaml" ] && agent_eval="stable"
        echo "<tr><td nowrap><code>${agent_name}</code></td><td>${short_desc}</td><td>${agent_eval}</td></tr>"
      done
      if [ "$has_agents" = true ]; then echo "</table>"; fi
    fi

    if [ "$has_skills" = false ] && [ "$has_agents" = false ] && [ "$has_workflows" = false ]; then
      has_mcp=$(python3 -c "import json; d=json.load(open('${plugin_dir}.claude-plugin/plugin.json')); print('yes' if d.get('mcpServers') else 'no')" 2>/dev/null)
      if [ "$has_mcp" = "yes" ]; then
        echo "This plugin provides an MCP server only — no skills or agents. Other plugins declare it as a dependency so the MCP server is installed automatically."
      else
        echo "No skills or agents yet."
      fi
    fi

    echo ""
  done

  if [ "$total_skills" -gt 0 ]; then
    echo "---"
    echo ""
    echo "**Eval coverage**"
    echo ""
    if [ "$consumer_total" -gt 0 ]; then
      consumer_pct=$((consumer_eval * 100 / consumer_total))
      echo "- Consumer: ${consumer_eval}/${consumer_total} (${consumer_pct}%)"
    fi
    if [ "$workshop_total" -gt 0 ]; then
      workshop_pct=$((workshop_eval * 100 / workshop_total))
      echo "- Workshop: ${workshop_eval}/${workshop_total} (${workshop_pct}%)"
    fi
  fi

  echo ""
  echo "---"
  echo ""
  echo "## Skill discovery matrix"
  echo ""
  echo "Generated from skill frontmatter and section headings. Token cost is a relative prompt-footprint size, not runtime usage or a model billing estimate. See contributor guidance for size ranges and methodology."
  echo ""
  echo "| Skill | Audience | Inputs | Outputs | Token cost |"
  echo "|---|---|---|---|---|"
  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    plugin_category=$(get_plugin_json_field "$plugin_dir" "category")
    [ -d "${plugin_dir}skills" ] || continue
    for skill_dir in "${plugin_dir}skills"/*/; do
      [ -f "${skill_dir}SKILL.md" ] || continue
      skill_name=$(basename "$skill_dir")
      audience=$(get_skill_audience "${skill_dir}SKILL.md" "$plugin_dir" "$plugin_category")
      inputs=$(get_skill_inputs "${skill_dir}SKILL.md")
      outputs=$(get_skill_outputs "${skill_dir}SKILL.md")
      token_cost=$(get_skill_token_cost "$skill_dir")
      echo "| \`${skill_name}\` | ${audience} | ${inputs} | ${outputs} | ${token_cost} |"
    done
  done
} > "$OUTPUT"

echo "Generated $OUTPUT"

###############################################################################
# Step 2: Update README.md plugin table between markers
###############################################################################

README="README.md"
if [ -f "$README" ]; then
  # Count plugins and skills
  plugin_count=0
  skill_count=0
  agent_count=0
  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    is_infra "$plugin" && continue
    plugin_count=$((plugin_count + 1))
    if [ -d "${plugin_dir}skills" ]; then
      for skill_dir in "${plugin_dir}skills"/*/; do
        [ -d "$skill_dir" ] && [ -f "${skill_dir}SKILL.md" ] && skill_count=$((skill_count + 1))
      done
    fi
    if [ -d "${plugin_dir}agents" ]; then
      for agent_file in "${plugin_dir}agents"/*.md; do
        [ -f "$agent_file" ] && agent_count=$((agent_count + 1))
      done
    fi
  done

  # Update badge counts (portable sed -i for macOS + Linux)
  sed_i() { if [[ "$OSTYPE" == darwin* ]]; then sed -i '' "$@"; else sed -i "$@"; fi; }
  sed_i "s|plugins-[0-9]*-blueviolet|plugins-${plugin_count}-blueviolet|" "$README"
  if grep -q "skills-[0-9]*-blue" "$README"; then
    sed_i "s|skills-[0-9]*-blue|skills-${skill_count}-blue|" "$README"
  else
    sed_i "s|\(.*plugins-.*blueviolet.*\)|\1\n[![Skills](https://img.shields.io/badge/skills-${skill_count}-blue)](./PLUGINS.md)|" "$README"
  fi
  if grep -q "agents-[0-9]*-" "$README"; then
    sed_i "s|agents-[0-9]*-[a-z]*|agents-${agent_count}-teal|" "$README"
  else
    sed_i "s|\(.*skills-.*blue.*\)|\1\n[![Agents](https://img.shields.io/badge/agents-${agent_count}-teal)](./PLUGINS.md)|" "$README"
  fi
  echo "Updated badges in $README (${plugin_count} plugins, ${skill_count} skills, ${agent_count} agents)"

  # Update plugin table
  table_content=""
  table_content+="<table>"$'\n'
  table_content+="<tr><th>Plugin</th><th>Description</th></tr>"
  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    is_infra "$plugin" && continue
    desc=$(get_plugin_desc "$plugin_dir")
    table_content+=$'\n'"<tr><td nowrap><b>${plugin}</b></td><td>${desc}</td></tr>"
  done
  table_content+=$'\n'"</table>"
  update_between_markers "$README" "PLUGIN TABLE" "$table_content"
  echo "Updated plugin table in $README"
fi

###############################################################################
# Step 3: Update CONTRIBUTING-SKILLS.md plugin table and good names
###############################################################################

CONTRIB="CONTRIBUTING-SKILLS.md"
if [ -f "$CONTRIB" ]; then
  # Plugin table
  contrib_table=""
  contrib_table+="<table>"$'\n'
  contrib_table+="<tr><th>Plugin</th><th>What it does</th><th>Example skills</th></tr>"
  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    is_infra "$plugin" && continue
    desc=$(get_plugin_desc "$plugin_dir")
    examples=$(get_example_skills "$plugin_dir" 3)
    contrib_table+=$'\n'"<tr><td nowrap><b>${plugin}</b></td><td>${desc}</td><td>${examples}</td></tr>"
  done
  contrib_table+=$'\n'"</table>"
  update_between_markers "$CONTRIB" "PLUGIN TABLE" "$contrib_table"
  echo "Updated plugin table in $CONTRIB"

  # Good names section (consumer plugins only)
  good_names=""
  good_names+="**Good names** describe the capability:"
  for plugin_dir in plugins/*/ plugins/*/*/; do
    [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
    plugin=$(basename "$plugin_dir")
    is_listed "$plugin" || continue
    local_category=$(get_plugin_json_field "$plugin_dir" "category")
    [ "$local_category" = "workshop" ] && continue
    desc=$(get_plugin_desc "$plugin_dir")
    good_names+=$'\n'"- \`${plugin}\` — ${desc}"
  done
  update_between_markers "$CONTRIB" "GOOD NAMES" "$good_names"
  echo "Updated good names in $CONTRIB"
fi

###############################################################################
# Step 4: Generate each plugin's README.md
###############################################################################

for plugin_dir in plugins/*/ plugins/*/*/; do
  [ -f "${plugin_dir}.claude-plugin/plugin.json" ] || continue
  plugin=$(basename "$plugin_dir")
  desc=$(get_plugin_desc "$plugin_dir")
  title=$(to_display_name "$plugin")
  cross_ref=$(get_plugin_json_field "$plugin_dir" "crossRef")

  readme_file="${plugin_dir}README.md"

  {
    echo "<!-- Auto-generated — do not edit manually. -->"
    echo ""
    echo "# ${title} Plugin"
    echo ""
    echo "${desc}."

    if [ -n "$cross_ref" ]; then
      echo ""
      echo "$cross_ref"
    fi

    # Workflows
    has_workflows=false
    workflow_content=""
    if [ -d "${plugin_dir}workflows" ]; then
      for workflow_dir in "${plugin_dir}workflows"/*/; do
        [ -d "$workflow_dir" ] || continue
        [ -f "${workflow_dir}SKILL.md" ] || continue
        has_workflows=true
        workflow_name=$(basename "$workflow_dir")
        workflow_display=$(to_display_name "$workflow_name")
        workflow_desc=$(get_description "${workflow_dir}SKILL.md")
        short_desc=$(get_desc_first_sentence "$workflow_desc")
        workflow_content+="- **${workflow_display}** (\`${workflow_name}\`) — ${short_desc}"$'\n'
      done
    fi

    # Skills
    has_skills=false
    skill_content=""
    if [ -d "${plugin_dir}skills" ]; then
      for skill_dir in "${plugin_dir}skills"/*/; do
        [ -d "$skill_dir" ] || continue
        [ -f "${skill_dir}SKILL.md" ] || continue
        has_skills=true
        skill_name=$(basename "$skill_dir")
        skill_display=$(to_display_name "$skill_name")
        skill_desc=$(get_description "${skill_dir}SKILL.md")
        short_desc=$(get_desc_first_sentence "$skill_desc")
        skill_content+="- **${skill_display}** (\`/${plugin}:${skill_name}\`) — ${short_desc}"$'\n'
      done
    fi

    # Agents
    has_agents=false
    agent_content=""
    if [ -d "${plugin_dir}agents" ]; then
      agent_files=()
      for f in "${plugin_dir}agents"/*.md; do
        [ -f "$f" ] && agent_files+=("$f")
      done
      for d in "${plugin_dir}agents"/*/; do
        [ -d "$d" ] || continue
        dname=$(basename "$d")
        [ -f "${d}${dname}.md" ] && agent_files+=("${d}${dname}.md")
      done
      for agent_file in "${agent_files[@]}"; do
        has_agents=true
        agent_name=$(basename "$agent_file" .md)
        agent_display=$(to_display_name "$agent_name")
        agent_desc=$(get_description "$agent_file")
        short_desc=$(get_desc_first_sentence "$agent_desc")
        agent_content+="- **${agent_display}** (\`${agent_name}\`) — ${short_desc}"$'\n'
      done
    fi

    if [ "$has_skills" = true ] || [ "$has_agents" = true ] || [ "$has_workflows" = true ]; then
      echo ""
      echo "## What's Included"

      if [ "$has_workflows" = true ]; then
        echo ""
        echo "### Workflows"
        echo ""
        echo "Guided, multi-step workflows. Each one chains several skills and pauses for your decisions at its checkpoints. Ask for a workflow by name, or describe your goal and let the plugin's assistant route you."
        echo ""
        printf "%s" "$workflow_content"
      fi

      if [ "$has_skills" = true ]; then
        echo ""
        echo "### Skills"
        echo ""
        printf "%s" "$skill_content"
      fi

      if [ "$has_agents" = true ]; then
        echo ""
        echo "### Agents"
        echo ""
        printf "%s" "$agent_content"
      fi
    else
      has_mcp=$(python3 -c "import json; d=json.load(open('${plugin_dir}.claude-plugin/plugin.json')); print('yes' if d.get('mcpServers') else 'no')" 2>/dev/null)
      echo ""
      if [ "$has_mcp" = "yes" ]; then
        echo "This plugin provides an MCP server only — no skills or agents. Other plugins declare it as a dependency so the MCP server is installed automatically."
      else
        echo "No skills or agents yet."
      fi
    fi

    # Sources
    sources=$(get_plugin_sources_md "$plugin_dir")
    if [ -n "$sources" ]; then
      echo ""
      echo "## Sources"
      echo ""
      echo "$sources"
    fi
  } > "$readme_file"

  echo "Generated ${readme_file}"
done

echo ""
echo "Done. All plugin surfaces updated from plugin.json."
