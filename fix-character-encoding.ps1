# FIX: Remove Em-Dashes and Fix Character Encoding
#
# The build is failing because react-snap cannot parse em-dashes
# in JSX string templates. We need to replace them with hyphens.

$sourceDir = "c:\Users\KSHITU\Desktop\Antigraviti\Propertyujjain\src"

# Get all JSX files
$jsxFiles = Get-ChildItem -Path "$sourceDir\pages" -Filter "*.jsx" -Recurse
$jsxFiles += Get-ChildItem -Path "$sourceDir\components" -Filter "*.jsx" -Recurse
$jsxFiles += Get-ChildItem -Path "$sourceDir\data" -Filter "*.js" -Recurse

$replacementsMade = 0

foreach ($file in $jsxFiles) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $originalLength = $content.Length
    
    # Replace em-dashes (U+2014) with hyphen
    $content = $content -replace [char]0x2014, ' - '
    
    # Replace smart quotes (U+201C, U+201D) with straight quotes  
    $content = $content -replace [char]0x201C, '"'
    $content = $content -replace [char]0x201D, '"'
    
    # Replace smart apostrophes (U+2018, U+2019) with straight single quote
    $content = $content -replace [char]0x2018, "'"
    $content = $content -replace [char]0x2019, "'"
    
    # Replace ellipsis (U+2026) with three dots
    $content = $content -replace [char]0x2026, '...'
    
    if ($content.Length -ne $originalLength) {
        Set-Content $file.FullName -Value $content -Encoding UTF8
        $replacementsMade++
        Write-Host "Fixed: $($file.Name)"
    }
}

Write-Host "`nCompleted: Fixed $replacementsMade files"
Write-Host "Next step: Run 'npm run build' to test the fix"

