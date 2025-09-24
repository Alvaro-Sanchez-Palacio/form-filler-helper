# Contributing to LS FR Helper Extension

Thank you for your interest in contributing to the LS FR Helper Extension! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Process](#contributing-process)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)
- [Issue Reporting](#issue-reporting)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. Please be respectful and constructive in all interactions.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Chrome browser
- Git
- Basic knowledge of JavaScript and Chrome extension development

### Development Setup

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/lsfr-helper-extension.git
   cd lsfr-helper-extension
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development**
   ```bash
   npm run dev
   ```

4. **Load Extension in Chrome**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

## Contributing Process

### Types of Contributions

We welcome various types of contributions:

- **Bug Fixes**: Fix existing issues
- **Feature Additions**: Add new functionality
- **Documentation**: Improve or add documentation
- **Testing**: Add or improve tests
- **Performance**: Optimize existing code
- **Accessibility**: Improve accessibility
- **UI/UX**: Enhance user interface

### Workflow

1. **Create an Issue**: Discuss your contribution first
2. **Fork the Repository**: Create your own fork
3. **Create a Branch**: Use descriptive branch names
4. **Make Changes**: Follow coding standards
5. **Test Your Changes**: Ensure everything works
6. **Submit a Pull Request**: Provide clear description

## Coding Standards

### JavaScript Style

- Use ES6+ features
- Follow ESLint configuration
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions small and focused

### Code Organization

```
src/
├── background/     # Service worker logic
├── content/        # Content script injection
└── sidebar/        # Sidebar panel UI
```

### Naming Conventions

- **Files**: Use kebab-case (e.g., `sidebar-content.js`)
- **Variables**: Use camelCase (e.g., `emailData`)
- **Constants**: Use UPPER_SNAKE_CASE (e.g., `MAX_CONTACTS`)
- **Functions**: Use camelCase (e.g., `fillFormWithData`)

### Code Examples

#### Good Example
```javascript
/**
 * Fills form fields with provided email data
 * @param {Object} emailData - The email data to fill
 * @returns {Object} Result object with success status
 */
function fillFormWithData(emailData) {
    if (!emailData || typeof emailData !== 'object') {
        throw new Error('Invalid email data provided');
    }
    
    // Implementation here
    return { success: true, fieldsFilled: 5 };
}
```

#### Bad Example
```javascript
function fill(data) {
    // No validation, no documentation
    // Implementation here
}
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test -- --coverage
```

### Writing Tests

- Write tests for new functionality
- Aim for high test coverage
- Use descriptive test names
- Test both success and error cases

#### Test Example

```javascript
describe('fillFormWithData', () => {
    test('should fill form with valid data', () => {
        const emailData = {
            email: 'test@example.com',
            'first-name': 'John'
        };
        
        const result = fillFormWithData(emailData);
        
        expect(result.success).toBe(true);
        expect(result.fieldsFilled).toBeGreaterThan(0);
    });
    
    test('should throw error with invalid data', () => {
        expect(() => {
            fillFormWithData(null);
        }).toThrow('Invalid email data provided');
    });
});
```

## Documentation

### Code Documentation

- Add JSDoc comments for all public functions
- Include parameter types and return values
- Provide usage examples where helpful

### User Documentation

- Update user guide for new features
- Add screenshots for UI changes
- Update API documentation for new functions

### README Updates

- Update installation instructions if needed
- Add new features to the features list
- Update version information

## Issue Reporting

### Before Creating an Issue

1. Check existing issues
2. Search for similar problems
3. Verify the issue still exists
4. Gather relevant information

### Issue Template

```markdown
**Bug Description**
A clear description of the bug.

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
What you expected to happen.

**Actual Behavior**
What actually happened.

**Environment**
- Browser: Chrome 88+
- Extension Version: 1.0.0
- OS: Windows 10

**Additional Context**
Any other relevant information.
```

## Pull Request Process

### Before Submitting

1. **Run Tests**: Ensure all tests pass
2. **Run Linting**: Fix any linting issues
3. **Test Manually**: Verify functionality works
4. **Update Documentation**: Update relevant docs
5. **Squash Commits**: Clean up commit history

### Pull Request Template

```markdown
**Description**
Brief description of changes.

**Type of Change**
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

**Testing**
- [ ] Tests pass
- [ ] Manual testing completed
- [ ] No breaking changes

**Screenshots** (if applicable)
Add screenshots for UI changes.

**Checklist**
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

### Review Process

1. **Automated Checks**: CI/CD pipeline runs
2. **Code Review**: Maintainers review code
3. **Testing**: Manual testing by reviewers
4. **Approval**: At least one approval required
5. **Merge**: Maintainer merges the PR

## Development Guidelines

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push branch
git push origin feature/new-feature

# Create pull request
```

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add CSV export functionality
fix: resolve radio button selection issue
docs: update user guide with new features
test: add unit tests for notification system
refactor: improve form field detection logic
```

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `test/description` - Test improvements
- `refactor/description` - Code refactoring

## Getting Help

### Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/)
- [Chrome APIs Reference](https://developer.chrome.com/docs/extensions/reference/)

### Community

- GitHub Issues for bug reports
- GitHub Discussions for questions
- Pull Requests for contributions

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- GitHub contributors list

Thank you for contributing to the LS FR Helper Extension!

