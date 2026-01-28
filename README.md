# CampOps (eshophtml)

간단한 Vite + React 프론트엔드 템플릿 프로젝트입니다.

- 저장소: https://github.com/mainoda3-sys/eshophtml

## 소개
이 프로젝트는 Vite + React(모든 소스가 `.js`로 작성됨)를 사용해 만든 캠핑/예약 스타일의 데모 프론트엔드입니다. 로컬에서 개발 서버를 실행해 UI를 확인하고 수정할 수 있습니다.

## 요구사항
- Node.js 16.8 이상 (권장 최신 LTS)
- npm (Node 설치 시 포함)

## 설치
프로젝트 루트로 이동한 후 의존성을 설치합니다.

Windows (`cmd.exe`) 예시:

```cmd
cd C:\Users\Administrator\Downloads\project_final
npm install
```

## 개발 서버 실행
개발용 핫 리로드 서버를 실행합니다.

```cmd
npm run dev
```

기본적으로 `http://localhost:5173` 에서 확인할 수 있습니다 (Vite가 사용하는 기본 포트).

## 빌드
프로덕션 빌드를 생성합니다.

```cmd
npm run build
```

빌드 결과물은 `dist/` 디렉터리에 생성됩니다.

## 빌드 결과 미리보기
로컬에서 빌드 결과를 미리 보려면:

```cmd
npm run preview
```

## 배포
생성된 `dist/` 폴더를 정적 호스팅(예: GitHub Pages, Netlify, Vercel 등)에 배포하면 됩니다.

## 개발 팁
- 코드 스타일/변경사항은 `src/` 폴더를 확인하세요.
- 모든 컴포넌트와 페이지는 `.js` 확장자를 사용하도록 정리되어 있습니다.
- Vite 설정은 `vite.config.mjs` (ESM) 파일을 사용합니다.

## 기여
자유롭게 PR을 보내주세요. 간단한 이슈/버그 리포트도 환영합니다.

