# 🚀 청춘광고 웹사이트 실행 방법

## 📁 폴더 위치
```
C:\Users\A\Desktop\cheongchun-ad-vercel-fixed\
```

## 🎯 실행 방법 (3가지)

### 1️⃣ **start-website.bat** (추천! 🎉)
- **가장 예쁘고 자세한 버전**
- ASCII 아트와 단계별 진행 표시
- 오류 처리 포함
- **실행**: 파일 더블클릭

### 2️⃣ **quick-start.bat** (초간단 버전)
- 한 줄로 모든 작업 수행
- **실행**: 파일 더블클릭

### 3️⃣ **run-dev.ps1** (PowerShell 버전)
- PowerShell 전용
- 컬러 출력
- **실행**: PowerShell에서 `.\run-dev.ps1`

## 🌐 웹사이트 접속
- **주소**: http://localhost:3000
- **모바일 테스트**: http://[내IP]:3000

## 🛠️ 기술 스택
- **Next.js 14** (React 프레임워크)
- **TypeScript** (타입 안전성)
- **Tailwind CSS** (스타일링)
- **반응형 디자인** (모바일/데스크톱 지원)

## 📋 웹사이트 정보
- **회사명**: 청춘광고
- **슬로건**: "바쁘니까 청춘이다"
- **주요 서비스**: LED간판, 플렉스 간판, 현수막, 실사출력
- **대표**: 이현규
- **연락처**: 02-2202-4933

## 🔧 문제 해결

### PowerShell 실행 정책 오류
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 포트 변경
```bash
# 환경변수로 포트 변경
set PORT=3001
npm run dev
```

### 의존성 재설치
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📱 모바일 테스트
1. 컴퓨터와 모바일이 같은 WiFi에 연결
2. 컴퓨터 IP 주소 확인: `ipconfig`
3. 모바일에서 `http://[컴퓨터IP]:3000` 접속

## 🎨 커스터마이징
- **색상 변경**: `tailwind.config.js` 수정
- **콘텐츠 수정**: `src/components/` 폴더의 파일들 수정
- **이미지 추가**: `public/images/` 폴더에 추가

---
**청춘광고** - 바쁘니까 청춘이다! 🎉

