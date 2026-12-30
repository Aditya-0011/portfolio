"use client";

import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";
import Script from "next/script";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      size: "flexible";
      theme: "dark";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export type TurnstileHandle = { reset: () => void };

type Props = {
  ref: Ref<TurnstileHandle>;
  siteKey: string;
  onTokenChange: (token: string | null) => void;
};

export default function Turnstile({ ref, siteKey, onTokenChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);
  const [ready, setReady] = useState(false);
  const changeToken = useEffectEvent(onTokenChange);

  useImperativeHandle(
    ref,
    () => ({
      reset: () => {
        if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
      },
    }),
    [],
  );

  useEffect(() => {
    if (!ready || !containerRef.current) return;

    const widgetId = window.turnstile?.render(containerRef.current, {
      sitekey: siteKey,
      size: "flexible",
      theme: "dark",
      callback: (token) => changeToken(token),
      "expired-callback": () => changeToken(null),
      "error-callback": () => changeToken(null),
    });
    widgetIdRef.current = widgetId;

    return () => {
      widgetIdRef.current = undefined;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [ready, siteKey]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <div ref={containerRef} className="h-16.25" />
    </>
  );
}
