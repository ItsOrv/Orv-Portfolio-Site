@echo off
REM Orv Portfolio Site Update Script for Windows
REM This script automatically updates the GitHub Pages site when changes are made

setlocal enabledelayedexpansion

REM Colors (limited support in Windows CMD)
set "RED=[91m"
set "GREEN=[92m"
set "YELLOW=[93m"
set "BLUE=[94m"
set "NC=[0m"

REM Function to print colored output
:print_status
echo %BLUE%[INFO]%NC% %~1
goto :eof

:print_success
echo %GREEN%[SUCCESS]%NC% %~1
goto :eof

:print_warning
echo %YELLOW%[WARNING]%NC% %~1
goto :eof

:print_error
echo %RED%[ERROR]%NC% %~1
goto :eof

REM Check if we're in a git repository
:check_git_repo
git rev-parse --git-dir >nul 2>&1
if errorlevel 1 (
    call :print_error "Not in a git repository!"
    exit /b 1
)
goto :eof

REM Check for uncommitted changes
:check_uncommitted_changes
git diff-index --quiet HEAD --
if errorlevel 1 (
    call :print_warning "You have uncommitted changes. Please commit them first."
    echo Uncommitted files:
    git diff --name-only
    set /p "continue=Do you want to continue anyway? (y/N): "
    if /i not "!continue!"=="y" (
        exit /b 1
    )
)
goto :eof

REM Run tests
:run_tests
call :print_status "Running tests..."
npm run test:run
if errorlevel 1 (
    call :print_error "Tests failed! Please fix the issues before deploying."
    exit /b 1
)
call :print_success "All tests passed!"
goto :eof

REM Build the project
:build_project
call :print_status "Building the project..."
npm run build
if errorlevel 1 (
    call :print_error "Build failed! Please fix the issues before deploying."
    exit /b 1
)
call :print_success "Build completed successfully!"
goto :eof

REM Commit and push changes
:commit_and_push
