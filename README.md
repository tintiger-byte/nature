# AI 생물 관찰일지 웹앱

## 1. 프로젝트 개요
초등학생이 생물을 관찰하고 기록하며 AI 피드백을 받는 웹앱입니다.

## 2. 구조
- frontend: 학생용 UI
- backend: Firebase Functions
- firebase: 설정

## 3. 실행 방법

### 1) Firebase 설정
- Firebase 프로젝트 생성
- Authentication, Firestore, Functions 활성화

### 2) 프론트 실행
```
npm install
npm start
```

### 3) 배포
```
firebase deploy
```

## 4. 주요 기능
- 관찰일지 작성
- AI 피드백
- 교사용 대시보드 (확장 가능)
