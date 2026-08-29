- Review the build output for specific error messages
- Ensure all environment variables are properly set

## Security Notes

- Never commit sensitive information (API keys, passwords)
- Use environment variables for configuration
- Review changes before deploying with `-f` flag

## Best Practices

1. **Always test locally** before deploying
2. **Use descriptive commit messages**
3. **Review changes** in GitHub before merging
4. **Monitor deployment status** in GitHub Actions
5. **Keep dependencies updated**

## File Structure

```
scripts/
├── README.md              # This file
├── update-site.js         # Node.js script (cross-platform)
├── update-site.sh         # Linux/macOS shell script
├── update-site.bat        # Windows batch script
└── update-site.ps1        # PowerShell script
```

## Contributing

To improve these scripts:

1. Test on your platform
2. Follow the existing code style
3. Add appropriate error handling
4. Update documentation
5. Submit a pull request

## License

These scripts are part of the Orv Portfolio project and follow the same license terms.
