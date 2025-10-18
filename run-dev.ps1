# 청춘광고 웹사이트 개발 서버 시작 스크립트
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   청춘광고 웹사이트 개발 서버 시작" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 스크립트가 있는 폴더로 이동
Set-Location $PSScriptRoot
Write-Host "현재 위치: $PWD" -ForegroundColor Green
Write-Host ""

# 의존성 설치
Write-Host "의존성 설치 중..." -ForegroundColor Yellow
try {
    npm install --no-fund --no-audit
    if ($LASTEXITCODE -ne 0) {
        throw "npm install 실패"
    }
    Write-Host "의존성 설치 완료!" -ForegroundColor Green
} catch {
    Write-Host "오류: $_" -ForegroundColor Red
    Read-Host "엔터를 눌러 종료"
    exit 1
}

Write-Host ""
Write-Host "개발 서버 시작 중..." -ForegroundColor Yellow
Write-Host "브라우저에서 http://localhost:3000 으로 접속하세요" -ForegroundColor Cyan
Write-Host ""
Write-Host "서버를 중지하려면 Ctrl+C를 누르세요" -ForegroundColor Red
Write-Host ""

# 개발 서버 실행
npm run dev