import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';
import { parameters as reactArgTypes } from '@storybook/react/entry-preview-argtypes';

import { ProgressBar } from './ProgressBar';
import {
  MobileShowcase,
  ShowcaseSection,
  ShowcaseStack,
  ShowcaseRow,
  ShowcaseWidth,
  figmaMobileUrl,
  withMobileWidth,
} from './mobile-showcase';

// Catalog copy (progress_bar_configurator.dart): "Korak X od N",
// "Trenutno: Korak X" / "Vsi koraki so zaključeni", vertical heading "N korakov".
const stepsHeading = (n) => {
  const r = n % 100;
  if (r === 1) return `${n} korak`;
  if (r === 2) return `${n} koraka`;
  if (r === 3 || r === 4) return `${n} koraki`;
  return `${n} korakov`;
};

const verticalLabels = (total, current) =>
  Array.from({ length: total }, (_, i) => (i + 1 === current ? 'Trenutni korak' : `Korak ${i + 1}`));

const linearSupporting = (current, total) =>
  current >= total ? 'Vsi koraki so zaključeni' : `Trenutno: Korak ${current}`;

const bar = (props, key) =>
  React.createElement(ShowcaseWidth, { width: 361, key }, React.createElement(ProgressBar, props));

const renderVariants = () =>
  React.createElement(
    MobileShowcase,
    { title: 'Prikaz korakov' },
    React.createElement(
      ShowcaseRow,
      { gap: 64, className: 'mobile-showcase__row--top' },
      React.createElement(
        ShowcaseStack,
        { gap: 48 },
        React.createElement(
          ShowcaseSection,
          { title: 'Segmentiran · Linearni · Koračni' },
          React.createElement(
            ShowcaseStack,
            { gap: 40 },
            bar({ variant: 'segmented', currentStep: 1, totalSteps: 6 }, 's'),
            bar({ variant: 'linear', value: 0.4 }, 'l'),
            bar({ variant: 'stepped', currentStep: 2, totalSteps: 3 }, 'st'),
          ),
        ),
        React.createElement(
          ShowcaseSection,
          { title: 'Koračni z besedilom' },
          React.createElement(
            ShowcaseStack,
            { gap: 40 },
            ...[3, 4, 5].map((n) =>
              bar({ variant: 'stepped', currentStep: 2, totalSteps: n, label: `Korak 2 od ${n}` }, n),
            ),
            bar({ variant: 'stepped', currentStep: 3, totalSteps: 6, label: 'Korak 3 od 6' }, 6),
          ),
        ),
        React.createElement(
          ShowcaseSection,
          { title: 'Linearni z besedilom' },
          React.createElement(
            ShowcaseStack,
            { gap: 40 },
            ...[3, 6, 10].map((c) =>
              bar(
                {
                  variant: 'linear',
                  value: c / 10,
                  currentStep: c,
                  totalSteps: 10,
                  label: `Korak ${c} od 10`,
                  supportingText: linearSupporting(c, 10),
                },
                c,
              ),
            ),
          ),
        ),
      ),
      React.createElement(
        ShowcaseSection,
        { title: 'Koračni · Navpično' },
        bar(
          {
            variant: 'stepped',
            orientation: 'vertical',
            currentStep: 6,
            totalSteps: 10,
            label: stepsHeading(10),
            stepLabels: verticalLabels(10, 6),
          },
          'v',
        ),
      ),
    ),
  );

// progress_bar_configurator.dart: _label, _supportingText, stepLabels and the value.
// `current` is the clamped step (1..total); Vrednost is 1..10 in the panel, 0..1 for the widget.
const withCatalogTexts = (args, current) => {
  const vertical = args.variant === 'stepped' && args.orientation === 'vertical';
  const total = Number(args.totalSteps);
  const text = Boolean(args.showText) && args.variant !== 'segmented';
  const linearUsesSteps = args.variant === 'linear' && Boolean(args.showText);
  return {
    variant: args.variant,
    orientation: args.orientation,
    showText: args.showText,
    currentStep: current,
    totalSteps: total,
    value: linearUsesSteps ? current / total : Number(args.value) / 10,
    label: !text ? '' : vertical ? stepsHeading(total) : `Korak ${current} od ${total}`,
    supportingText: linearUsesSteps ? linearSupporting(current, total) : '',
    // the vertical step labels do not depend on Besedilo
    stepLabels: vertical ? verticalLabels(total, current) : undefined,
  };
};

const MIN_STEPS = 2;
const MAX_STEPS = 10;
const clamp = (v, lo, hi) => Math.min(Math.max(Math.round(Number(v)) || lo, lo), hi);
const stepKey = (total) => `currentStep${total}`;
const snapshot = (args) => {
  const totalSteps = clamp(args.totalSteps, MIN_STEPS, MAX_STEPS);
  return {
    variant: args.variant,
    orientation: args.orientation,
    totalSteps,
    currentStep: Number(args.currentStep),
    shown: Number(args[stepKey(totalSteps)]),
  };
};

/**
 * The catalog state the args stand for, before any arg is written back:
 * - Različica / Usmerjenost reset the step counts (_setVariant / _setOrientation: 6/10/3, 10/6 or 3);
 * - the visible "Trenutni korak" (currentStep<N>, a slider 1..N for Skupaj korakov N) sets the step;
 * - Skupaj korakov clamps the step (its slider handler).
 * `currentStep` stays the arg the URL and the reference maps use.
 */
const catalogState = (args, before) => {
  const now = snapshot(args);
  let total = now.totalSteps;
  let current = now.currentStep;
  const vertical = args.variant === 'stepped' && args.orientation === 'vertical';
  if (before.variant !== now.variant) {
    total = { segmented: 6, linear: 10, stepped: vertical ? 10 : 3 }[args.variant];
  } else if (before.orientation !== now.orientation) {
    if (vertical) {
      total = 10;
      current = 6;
    } else total = 3;
  } else if (
    before.totalSteps === now.totalSteps &&
    before.currentStep === now.currentStep &&
    before.shown !== now.shown
  ) {
    current = now.shown;
  }
  return { total, current: clamp(current, 1, total) };
};

/**
 * The story writes Storybook args back (the canonical `currentStep`, the slider of the shown total,
 * `stepMax`). updateArgs reaches the args only a render or two later, and a fast drag of a slider
 * renders several times before the effects run. A write-back that landed late used to read as a
 * change from outside (the URL, a map) and was written over the slider being dragged: Trenutni
 * korak and the step went back and forth for seconds. So:
 * - only the effect of the newest render writes (an older render's effect has old args);
 * - `inflight`: arg -> { latest, stale } - the value sent last and the values the arg can still
 *   show until it arrives (the value before the first of these writes, every value sent since).
 *   A render reads a stale value as the latest write; any other value came from outside and wins.
 */
const withOwnWrites = (args, inflight) => {
  const out = { ...args };
  for (const [key, write] of Object.entries(inflight)) {
    if (write.stale.has(args[key])) out[key] = write.latest;
  }
  return out;
};

/** After a write arrived (or a value from outside replaced it), it is no longer on its way. */
const settleOwnWrites = (args, inflight) => {
  for (const [key, write] of Object.entries(inflight)) {
    if (args[key] === write.latest || !write.stale.has(args[key])) delete inflight[key];
  }
};

const TOTALS = Array.from({ length: MAX_STEPS - MIN_STEPS + 1 }, (_, i) => MIN_STEPS + i);
const currentStepArgs = (v) => Object.fromEntries(TOTALS.map((n) => [stepKey(n), v]));
const currentStepArgTypes = Object.fromEntries(
  TOTALS.map((n) => [
    stepKey(n),
    {
      name: 'Trenutni korak',
      type: { name: 'number' },
      control: { type: 'range', min: 1, max: n, step: 1 },
      if: { arg: 'stepMax', eq: n },
    },
  ]),
);

// Controls order = the twin's propTypes order (docgen first, then args docgen does not know).
// The per-total "Trenutni korak" sliders go where the catalog has them: before Skupaj korakov.
const extractArgTypes = (component) => {
  const docgen = reactArgTypes.docs.extractArgTypes(component) || {};
  const out = {};
  for (const [key, argType] of Object.entries(docgen)) {
    if (key === 'totalSteps') TOTALS.forEach((n) => (out[stepKey(n)] = { name: stepKey(n) }));
    out[key] = argType;
  }
  return out;
};

export default {
  title: 'Gradniki - mobile/Prikaz korakov',
  component: ProgressBar,
  decorators: [withMobileWidth],
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: figmaMobileUrl('3911:6870') },
    platformCode: { component: 'progress-bar' },
    mobileWidth: 361,
    docs: { extractArgTypes },
  },
  tags: ['autodocs'],
  render: (shownArgs, context) => {
    // Storybook leaves out of `args` every arg whose `if` is false (Skupaj korakov with Vrednost,
    // the per-total Trenutni korak sliders); the catalog state needs all of them.
    const raw = context.unmappedArgs ?? shownArgs;
    const [, updateArgs] = useArgs();
    const inflight = useRef({});
    const renders = useRef(0);
    const render = ++renders.current;
    const args = withOwnWrites(raw, inflight.current);
    const previous = useRef(null);
    if (!previous.current) previous.current = snapshot(args);
    // Computed during render, so the preview never shows a step above the total (not even
    // for the frame before the args below are written back).
    const { total, current } = catalogState(args, previous.current);
    // The plain linear bar (Besedilo off) is set by Vrednost, every other one by the steps.
    const byValue = args.variant === 'linear' && !args.showText;
    const stepMax = byValue ? 0 : total;
    const shownKey = stepKey(total);
    useEffect(() => {
      if (render !== renders.current) return; // a newer render has newer args; its effect writes
      settleOwnWrites(raw, inflight.current);
      // the hidden per-total sliders go back to their initial 1 (they stay out of the URL)
      const target = {
        ...currentStepArgs(1),
        totalSteps: total,
        currentStep: current,
        [shownKey]: current,
        stepMax,
        byValue,
      };
      // against the args with the writes on their way: a value already sent is not sent again
      const patch = Object.fromEntries(Object.entries(target).filter(([k, v]) => args[k] !== v));
      previous.current = snapshot({ ...args, ...target });
      if (!Object.keys(patch).length) return;
      for (const [key, value] of Object.entries(patch)) {
        const write = (inflight.current[key] ??= { stale: new Set([raw[key]]) });
        write.latest = value;
        write.stale.add(value);
      }
      updateArgs(patch);
    });
    return React.createElement(ProgressBar, withCatalogTexts({ ...args, totalSteps: total }, current));
  },
  args: {
    variant: 'segmented',
    orientation: 'horizontal',
    showText: true,
    value: 5,
    currentStep: 1,
    ...currentStepArgs(1),
    totalSteps: 6,
    stepMax: 6,
    byValue: false,
  },
  argTypes: {
    variant: {
      name: 'Različica',
      control: {
        type: 'select',
        labels: { segmented: 'Segmentiran', linear: 'Linearni', stepped: 'Koračni' },
      },
      options: ['segmented', 'linear', 'stepped'],
    },
    orientation: {
      name: 'Usmerjenost',
      control: { type: 'inline-radio', labels: { horizontal: 'Vodoravno', vertical: 'Navpično' } },
      options: ['horizontal', 'vertical'],
      if: { arg: 'variant', eq: 'stepped' },
    },
    showText: {
      name: 'Besedilo',
      control: { type: 'boolean' },
      if: { arg: 'variant', neq: 'segmented' },
    },
    // Catalog sliders. Vrednost: 1..10 here (designer), the catalog's 0..1; the widget gets value / 10.
    value: {
      name: 'Vrednost',
      control: { type: 'range', min: 1, max: 10, step: 1 },
      if: { arg: 'byValue' },
    },
    // The catalog's "Trenutni korak" slider ends at Skupaj korakov. A Storybook control has a fixed
    // range, so there is one per total (shown for stepMax = N); `currentStep` is the arg the story
    // renders (and the URL / reference maps set), kept in sync by the render.
    currentStep: { type: { name: 'number' }, table: { disable: true } },
    ...currentStepArgTypes,
    totalSteps: {
      name: 'Skupaj korakov',
      control: { type: 'range', min: MIN_STEPS, max: MAX_STEPS, step: 1 },
      if: { arg: 'byValue', truthy: false },
    },
    stepMax: { type: { name: 'number' }, table: { disable: true } },
    byValue: { type: { name: 'boolean' }, table: { disable: true } },
    label: { table: { disable: true } },
    supportingText: { table: { disable: true } },
    stepLabels: { table: { disable: true } },
    className: { table: { disable: true } },
  },
};

export const Variants = {
  name: 'Vse različice',
  render: renderVariants,
  parameters: { controls: { disable: true }, layout: 'fullscreen', mobileWidth: 0 },
};

export const Default = { name: 'Privzeto' };
