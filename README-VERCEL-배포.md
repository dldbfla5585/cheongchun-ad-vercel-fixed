# 🚀 청춘광고 Vercel 배포 가이드

## 📋 현재 상황
- **기존 사이트**: http://cheongchun123.mycafe24.com/ (카페24 무료 도메인)
- **목표**: Vercel로 마이그레이션하여 더 빠르고 안정적인 서비스 제공

## 🛠️ Vercel 배포 단계

### 1️⃣ **Vercel 계정 생성 및 프로젝트 연결**
1. [vercel.com](https://vercel.com) 접속
2. GitHub 계정으로 로그인
3. "New Project" 클릭
4. GitHub 저장소 선택: `cheongchun-ad-vercel-fixed`
5. "Import" 클릭

### 2️⃣ **환경 변수 설정**
Vercel 대시보드 → Project Settings → Environment Variables에서 설정:

```bash
# Vercel KV (데이터베이스)
KV_REST_API_URL=your_kv_url
KV_REST_API_TOKEN=your_kv_token

# 사이트 설정
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=청춘광고
```

### 3️⃣ **Vercel KV 데이터베이스 설정**
1. Vercel 대시보드 → Storage 탭
2. "Create Database" → "KV" 선택
3. 데이터베이스 이름: `cheongchun-kv`
4. 생성 후 환경 변수에 URL과 토큰 복사

### 4️⃣ **도메인 연결 (선택사항)**
1. Vercel 대시보드 → Domains 탭
2. "Add Domain" 클릭
3. 원하는 도메인 입력 (예: cheongchun-ad.com)
4. DNS 설정 안내에 따라 도메인 설정

## 🔧 주요 기능

### ✅ **완성된 기능**
- 🏠 **반응형 홈페이지** (모바일/데스크톱 최적화)
- 🎨 **관리자 페이지** (비밀번호: cheongchun2024)
- 📸 **갤러리 관리** (실시간 업로드/수정/삭제)
- 🖼️ **히어로 슬라이드 관리**
- 🎬 **영상 관리**
- 📋 **서비스 관리**
- 📞 **문의 폼** (이메일 전송)

### 🆕 **Vercel 장점**
- ⚡ **빠른 속도**: CDN을 통한 전 세계 빠른 로딩
- 🔄 **자동 배포**: GitHub 푸시 시 자동 배포
- 📊 **분석 도구**: 방문자 통계 및 성능 분석
- 🔒 **HTTPS 자동 적용**: 보안 연결 자동 설정
- 💰 **무료 플랜**: 충분한 무료 사용량 제공

## 📱 **사용 방법**

### **관리자 페이지 접속**
1. `https://your-domain.vercel.app/admin` 접속
2. 비밀번호: `cheongchun2024`
3. 갤러리, 슬라이드, 영상 등 관리

### **메인 사이트**
- `https://your-domain.vercel.app` 접속
- 모든 사용자가 실시간으로 업데이트된 내용 확인 가능

## 🔄 **카페24에서 Vercel로 마이그레이션**

### **기존 사이트 백업**
- 카페24의 모든 이미지와 콘텐츠는 이미 `public/images/` 폴더에 포함됨
- 관리자 페이지에서 추가 콘텐츠 관리 가능

### **도메인 전환**
1. Vercel에서 새 도메인 설정
2. DNS 설정 변경
3. 기존 카페24 사이트는 백업용으로 유지

## 🎯 **다음 단계**

1. **Vercel 배포 완료**
2. **Vercel KV 데이터베이스 설정**
3. **도메인 연결** (선택사항)
4. **관리자 페이지에서 콘텐츠 관리**
5. **기존 카페24 사이트에서 Vercel로 트래픽 전환**

## 📞 **지원**

문제가 발생하면:
- Vercel 대시보드의 Functions 탭에서 로그 확인
- GitHub Issues에 문제 보고
- 관리자 페이지에서 실시간 데이터 확인

---

**청춘광고** - 바쁘니까 청춘이다! 🎉
