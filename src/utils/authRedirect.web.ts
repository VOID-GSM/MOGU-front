// 로그인이 끝나면 돌아올 주소 (지금 접속한 웹 주소 기준)
export const getAuthRedirectUri = () => `${window.location.origin}/login/callback`;

// 웹: 팝업 대신 지금 페이지를 DataGSM 로그인 페이지로 이동한다
export const openLoginPage = (url: string): Promise<string | null> => {
  window.location.href = url;
  // 결과는 콜백 주소로 다시 열릴 때 처리한다
  // 뒤로 가기로 이 페이지가 그대로 되살아나면 취소로 본다
  return new Promise((resolve) => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      window.removeEventListener('pageshow', onPageShow);
      resolve(null);
    };
    window.addEventListener('pageshow', onPageShow);
  });
};

// 라우터가 주소를 읽기 전에 로그인 결과를 꺼내고 주소창·방문 기록에서 지운다
const readCallbackUrl = () => {
  if (typeof window === 'undefined') return null; // 서버에서 그릴 때
  const { pathname, href, hash, search } = window.location;
  if (!/^\/login\/callback\/?$/.test(pathname) || (!hash && !search)) return null;
  window.history.replaceState(window.history.state, '', pathname);
  return href;
};

let callbackUrl = readCallbackUrl();

export const takeWebCallbackUrl = () => {
  const url = callbackUrl;
  callbackUrl = null;
  return url;
};
