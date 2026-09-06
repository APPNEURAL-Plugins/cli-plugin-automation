# @appneural/cli-plugin-automation

## Project Overview

This plugin provides automation tools for the APPNEURAL platform, enabling users to automate repetitive tasks, workflows, and integrations using intelligent commands and scripting.

## Benefits

- Automate routine and complex workflows
- Integrate with other plugins for end-to-end automation
- Save time and reduce manual errors
- Scalable for personal and enterprise use

## Installation

```bash
npm add @appneural/cli-plugin-automation
```

## Available Commands (using anx tools)

| Command | Description |
| --- | --- |
| plugin-automation create <workflow> | Create a new automation workflow |
| plugin-automation run <workflow> | Run an automation workflow |
| plugin-automation list | List all automation workflows |
| plugin-automation update <workflow> <data> | Update an automation workflow |
| plugin-automation delete <workflow> | Delete an automation workflow |
| plugin-automation status <workflow> | Get the status of an automation workflow |

## Example Usage

```sh
# Create automation workflow
an tools plugin-automation create "daily-report"

# Run automation workflow
an tools plugin-automation run "daily-report"

# List automation workflows
an tools plugin-automation list

# Update automation workflow
an tools plugin-automation update "daily-report" '{"enabled":true}'

# Delete automation workflow
an tools plugin-automation delete "daily-report"

# Get workflow status
an tools plugin-automation status "daily-report"
```

---
For more details, see the documentation or contact the maintainer.
