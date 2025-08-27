declare global {
  namespace NodeJS {
    interface ProcessEnv {
      TIMESCALE_DB: string;
    }
  }
}

export {};
