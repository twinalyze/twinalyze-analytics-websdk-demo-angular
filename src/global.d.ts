declare module '@twinalyze/web-analytics' {
  interface TwinalyzeSDK {
    init(config: Record<string, unknown>): unknown;

    track(
      eventName: string,
      properties?: Record<string, unknown>,
    ): unknown;

    identify(
      userId: string,
      properties?: Record<string, unknown>,
    ): unknown;
  }

  const TwinalyzeAnalytics: TwinalyzeSDK;
  export default TwinalyzeAnalytics;
}
