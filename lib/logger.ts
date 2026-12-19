import "server-only";
import pino from "pino";

const isDev = process.env.NODE_ENV !== "production";

/**
 * 애플리케이션 전역 로거 (서버 전용).
 * 개발 환경에서는 debug 레벨까지, 운영 환경에서는 info 이상만 출력합니다.
 */
export const logger = pino({
  level: process.env.LOG_LEVEL ?? (isDev ? "debug" : "info"),
  base: { app: "start-kit" },
});

/**
 * 모듈별 자식 로거를 생성합니다.
 * @param module 로그에 표시할 모듈 이름
 * @returns 모듈 이름이 포함된 자식 로거
 */
export function createLogger(module: string) {
  return logger.child({ module });
}
