# Runs tests/test.html in headless Edge (or Chrome) and prints the JSON result. No dependencies.
$root = Split-Path -Parent $PSScriptRoot
$browser = @("C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$url = "file:///" + ($root -replace "\\", "/") + "/tests/test.html"
$out = Join-Path $env:TEMP "dreamsphere-dom.html"
Start-Process -FilePath $browser -ArgumentList "--headless=new", "--disable-gpu", "--virtual-time-budget=120000", "--dump-dom", $url -RedirectStandardOutput $out -RedirectStandardError "$out.err" -Wait -NoNewWindow
$text = Get-Content -Raw -Encoding UTF8 $out
if ($text -match '(?s)<pre id="result">(.*?)</pre>') { [System.Net.WebUtility]::HtmlDecode($Matches[1]) } else { "NO RESULT" }
