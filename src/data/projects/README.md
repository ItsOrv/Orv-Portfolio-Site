- `completed`: Finished projects
- `in-progress`: Currently being developed
- `planned`: Future projects

## Featured Projects

Set `featured: true` to display the project in the main projects section. Only featured projects are shown on the homepage.

## Automatic Detection

The system automatically:
- Detects new project files in this directory
- Generates project detail pages at `/project/{id}`
- Updates the projects section with new featured projects
- Creates navigation links to project pages

## Best Practices

1. **Descriptions**: Write clear, detailed descriptions that explain the project's purpose and value
2. **Technologies**: List all major technologies used
3. **Challenges & Solutions**: Provide real challenges faced and how they were solved
4. **Results**: Include measurable outcomes and metrics
5. **Images**: Use high-quality screenshots and project images
6. **Tags**: Use relevant tags for better categorization
7. **Consistency**: Follow the same structure and naming conventions

## File Structure

```
src/data/projects/
├── README.md (this file)
├── index.ts (exports and helper functions)
├── telegram-bot-manager.ts
├── cybersecurity-dashboard.ts
├── ai-automation-tool.ts
└── your-new-project.ts
```
