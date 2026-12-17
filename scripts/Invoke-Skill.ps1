<#
.SYNOPSIS
PowerShell runner for ai-mind-map-generator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-mind-map-generator'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Hệ thống hóa kiến thức / Study & exam revision: Breaking down textbooks, lectures, or certifications into memorable branches',
    'Lập kế hoạch & Brainstorm / Project kickoff & ideation: Organizing goals, stakeholders, risks, deliverables, and timelines',
    'Tóm tắt ghi chú / Meeting or book synthesis: Turning unstructured bullet dumps into a logical hierarchy'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Mind Map Generator - Transform topics and notes into structured hierarchical mind maps and Mermaid diagrams | Chuyển chủ đề và ghi chú thành sơ đồ tư duy phân cấp trực quan'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
