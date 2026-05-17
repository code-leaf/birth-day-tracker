import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // // 環境変数が設定されていない場合は、認証をスキップ（ローカル開発など）
  // const basicAuthUser = process.env.APP_USER;
  // const basicAuthPass = process.env.APP_PASSWORD;

  // if (!basicAuthUser || !basicAuthPass) {
  return NextResponse.next();
  // }

  // const authHeader = request.headers.get('authorization');

  // if (authHeader) {
  //   const authValue = authHeader.split(' ')[1];
  //   const [user, pwd] = Buffer.from(authValue, 'base64').toString().split(':');

  //   if (user === basicAuthUser && pwd === basicAuthPass) {
  //     return NextResponse.next();
  //   }
  // }

  // return new NextResponse('Authentication required', {
  //   status: 401,
  //   headers: {
  //     'WWW-Authenticate': 'Basic realm="Private App"',
  //   },
  // });
}

// 認証を適用するパスを指定 (ここではすべてのパスに適用)
export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};
