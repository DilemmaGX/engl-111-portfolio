import { Fragment, createElement, type ElementType, type ReactNode } from "react";

type AnyProps = Record<string, unknown>;

function make(type: ElementType, props?: AnyProps | null, key?: unknown) {
  const next: AnyProps = props ? { ...props } : {};

  if (key !== undefined && key !== null) {
    next.key = key as string;
  }

  const children = "children" in next ? next.children : undefined;
  delete next.children;

  if (children === undefined) {
    return createElement(type as never, next as never);
  }

  return Array.isArray(children)
    ? createElement(type as never, next as never, ...(children as ReactNode[]))
    : createElement(type as never, next as never, children as ReactNode);
}

export const h = {
  jsx: make,
  jsxs: make,
  Fragment,
};
