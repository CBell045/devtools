import * as goober from 'goober'
import { createEffect, createSignal } from 'solid-js'
import { useTheme } from '../components/theme'
import { tokens } from './tokens'

import type { TanStackDevtoolsTheme } from '../components/theme'
import type { ButtonVariant } from '../components/button'

const buttonVariantColors: Record<
  ButtonVariant,
  {
    bg: { light: string; dark: string }
    hover: { light: string; dark: string }
    active: { light: string; dark: string }
    text: { light: string; dark: string }
    border: { light: string; dark: string }
    outline: { light: string; dark: string }
    outlineHover: { light: string; dark: string }
  }
> = {
  primary: {
    bg: { light: tokens.colors.gray[900], dark: tokens.colors.gray[100] },
    hover: { light: tokens.colors.gray[800], dark: tokens.colors.gray[200] },
    active: { light: tokens.colors.gray[700], dark: tokens.colors.gray[300] },
    text: { light: '#fff', dark: tokens.colors.gray[900] },
    border: { light: tokens.colors.gray[800], dark: tokens.colors.gray[200] },
    outline: {
      light: tokens.colors.gray[900],
      dark: tokens.colors.gray[100],
    },
    outlineHover: {
      light: tokens.colors.gray[800],
      dark: tokens.colors.gray[200],
    },
  },
  secondary: {
    bg: { light: tokens.colors.gray[100], dark: tokens.colors.gray[100] },
    hover: { light: tokens.colors.gray[200], dark: tokens.colors.gray[200] },
    active: { light: tokens.colors.gray[300], dark: tokens.colors.gray[300] },
    text: { light: tokens.colors.gray[900], dark: tokens.colors.gray[900] },
    border: { light: tokens.colors.gray[300], dark: tokens.colors.gray[300] },
    outline: {
      light: tokens.colors.gray[700],
      dark: tokens.colors.gray[300],
    },
    outlineHover: {
      light: tokens.colors.gray[800],
      dark: tokens.colors.gray[200],
    },
  },
  info: {
    bg: { light: tokens.colors.blue[500], dark: tokens.colors.blue[500] },
    hover: { light: tokens.colors.blue[600], dark: tokens.colors.blue[600] },
    active: { light: tokens.colors.blue[700], dark: tokens.colors.blue[700] },
    text: { light: '#fff', dark: '#fff' },
    border: { light: tokens.colors.blue[500], dark: tokens.colors.blue[500] },
    outline: {
      light: tokens.colors.blue[700],
      dark: tokens.colors.blue[300],
    },
    outlineHover: {
      light: tokens.colors.blue[600],
      dark: tokens.colors.blue[200],
    },
  },
  warning: {
    bg: { light: tokens.colors.yellow[500], dark: tokens.colors.yellow[500] },
    hover: {
      light: tokens.colors.yellow[600],
      dark: tokens.colors.yellow[600],
    },
    active: {
      light: tokens.colors.yellow[700],
      dark: tokens.colors.yellow[700],
    },
    text: { light: '#fff', dark: '#fff' },
    border: {
      light: tokens.colors.yellow[500],
      dark: tokens.colors.yellow[500],
    },
    outline: {
      light: tokens.colors.yellow[700],
      dark: tokens.colors.yellow[300],
    },
    outlineHover: {
      light: tokens.colors.yellow[600],
      dark: tokens.colors.yellow[200],
    },
  },
  danger: {
    bg: { light: tokens.colors.red[500], dark: tokens.colors.red[500] },
    hover: { light: tokens.colors.red[600], dark: tokens.colors.red[600] },
    active: { light: tokens.colors.red[700], dark: tokens.colors.red[700] },
    text: { light: '#fff', dark: '#fff' },
    border: { light: tokens.colors.red[500], dark: tokens.colors.red[500] },
    outline: {
      light: tokens.colors.red[700],
      dark: tokens.colors.red[300],
    },
    outlineHover: {
      light: tokens.colors.red[600],
      dark: tokens.colors.red[200],
    },
  },
  success: {
    bg: { light: tokens.colors.green[500], dark: tokens.colors.green[500] },
    hover: { light: tokens.colors.green[600], dark: tokens.colors.green[600] },
    active: { light: tokens.colors.green[700], dark: tokens.colors.green[700] },
    text: { light: '#fff', dark: '#fff' },
    border: { light: tokens.colors.green[500], dark: tokens.colors.green[500] },
    outline: {
      light: tokens.colors.green[700],
      dark: tokens.colors.green[300],
    },
    outlineHover: {
      light: tokens.colors.green[600],
      dark: tokens.colors.green[200],
    },
  },
}
export const css = goober.css
const stylesFactory = (theme: TanStackDevtoolsTheme) => {
  const { colors, font, size, border } = tokens
  const { fontFamily } = font

  const t = (light: string, dark: string) => (theme === 'light' ? light : dark)
  const controlSurface = t(colors.white, colors.darkGray[800])
  const controlBorder = t(colors.gray[300], colors.gray[700])
  const panelSurface = t(
    'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
    'linear-gradient(180deg, #1b2130 0%, #121722 100%)',
  )
  const panelHairline = t('rgba(15, 23, 42, 0.08)', 'rgba(255, 255, 255, 0.08)')
  const softShadow = t(
    '0 14px 32px rgba(15, 23, 42, 0.08)',
    '0 16px 36px rgba(0, 0, 0, 0.35)',
  )
  const focusRing = t(
    '0 0 0 3px rgba(59, 130, 246, 0.2)',
    '0 0 0 3px rgba(96, 165, 250, 0.3)',
  )
  const buildButtonVariant = (variant: ButtonVariant) => {
    const v = buttonVariantColors[variant]
    const outlineColor = t(v.outline.light, v.outline.dark)
    const outlineHoverColor = t(v.outlineHover.light, v.outlineHover.dark)
    const solidBg = t(v.bg.light, v.bg.dark)
    const solidHover = t(v.hover.light, v.hover.dark)
    const solidActive = t(v.active.light, v.active.dark)
    const solidText = t(v.text.light, v.text.dark)
    const solidBorder = t(v.border.light, v.border.dark)

    return {
      ghost: css`
        background: transparent;
        color: ${outlineColor};
        border-color: transparent;
        &:hover {
          background: ${t(colors.gray[100], colors.darkGray[800])};
          color: ${outlineHoverColor};
        }
        &:active {
          background: ${t(colors.gray[200], colors.darkGray[700])};
          color: ${outlineHoverColor};
        }
      `,
      outline: css`
        background: transparent;
        color: ${outlineColor};
        border-color: ${outlineColor};
        &:hover {
          background: ${t(colors.gray[50], colors.darkGray[800])};
          color: ${outlineHoverColor};
          border-color: ${outlineHoverColor};
        }
        &:active {
          background: ${t(colors.gray[100], colors.darkGray[700])};
          color: ${outlineHoverColor};
          border-color: ${outlineHoverColor};
        }
      `,
      solid: css`
        background: ${solidBg};
        color: ${solidText};
        border-color: ${solidBorder};
        &:hover {
          background: ${solidHover};
          border-color: ${solidHover};
          box-shadow: ${t(
            tokens.shadow.xs('rgb(0 0 0 / 0.12)'),
            tokens.shadow.xs('rgb(0 0 0 / 0.5)'),
          )};
        }
        &:active {
          background: ${solidActive};
          border-color: ${solidActive};
          box-shadow: ${t(
            tokens.shadow.inner('rgb(0 0 0 / 0.2)'),
            tokens.shadow.inner('rgb(0 0 0 / 0.6)'),
          )};
        }
      `,
    }
  }
  const buttonVariants: Record<
    ButtonVariant,
    { ghost: string; outline: string; solid: string }
  > = {
    primary: buildButtonVariant('primary'),
    secondary: buildButtonVariant('secondary'),
    info: buildButtonVariant('info'),
    warning: buildButtonVariant('warning'),
    danger: buildButtonVariant('danger'),
    success: buildButtonVariant('success'),
  }

  const wrapperSize = 320

  return {
    logo: css`
      cursor: pointer;
      display: flex;
      flex-direction: column;
      background-color: transparent;
      border: none;
      width: ${size[12]};
      height: ${size[12]};
      font-family: ${fontFamily.sans};
      gap: ${tokens.size[0.5]};
      padding: 0;
      &:hover {
        opacity: 0.7;
      }
    `,

    selectWrapper: css`
      width: 100%;
      max-width: ${wrapperSize}px;
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    `,
    selectContainer: css`
      width: 100%;
    `,
    selectLabel: css`
      font-size: 0.875rem;
      font-weight: 500;
      color: ${t(colors.gray[900], colors.gray[100])};
      text-align: left;
    `,
    selectDescription: css`
      font-size: 0.8rem;
      color: ${t(colors.gray[500], colors.gray[400])};
      margin: 0;
      line-height: 1.3;
      text-align: left;
    `,
    select: css`
      appearance: none;
      width: 100%;
      padding: 0.6rem 3rem 0.6rem 0.9rem;
      border-radius: 0.75rem;
      background-color: ${controlSurface};
      color: ${t(colors.gray[900], colors.gray[100])};
      border: 1px solid ${controlBorder};
      font-size: 0.875rem;
      transition: all 0.2s ease;
      cursor: pointer;

      /* Custom arrow */
      background-image: url("data:image/svg+xml;utf8,<svg fill='%236b7280' height='20' viewBox='0 0 24 24' width='20' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>");
      background-repeat: no-repeat;
      background-position: right 0.75rem center;
      background-size: 1.25rem;

      &:hover {
        border-color: ${t(colors.gray[400], colors.gray[600])};
        box-shadow: ${t(
          '0 6px 18px rgba(15, 23, 42, 0.08)',
          '0 8px 20px rgba(0, 0, 0, 0.25)',
        )};
      }

      &:focus {
        outline: none;
        border-color: ${t(colors.blue[500], colors.blue[400])};
        box-shadow: ${focusRing};
      }
    `,
    inputWrapper: css`
      width: 100%;
      max-width: ${wrapperSize}px;
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    `,
    inputContainer: css`
      width: 100%;
    `,
    inputLabel: css`
      font-size: 0.875rem;
      font-weight: 500;
      color: ${t(colors.gray[900], colors.gray[100])};
      text-align: left;
    `,
    inputDescription: css`
      font-size: 0.8rem;
      color: ${t(colors.gray[500], colors.gray[400])};
      margin: 0;
      line-height: 1.3;
      text-align: left;
    `,
    input: css`
      appearance: none;
      box-sizing: border-box;
      width: 100%;
      padding: 0.6rem 0.9rem;
      border-radius: 0.75rem;
      background-color: ${controlSurface};
      color: ${t(colors.gray[900], colors.gray[100])};
      border: 1px solid ${controlBorder};
      font-size: 0.875rem;
      font-family: ${fontFamily.mono};
      transition: all 0.2s ease;

      &::placeholder {
        color: ${t(colors.gray[400], colors.gray[500])};
      }

      &:hover {
        border-color: ${t(colors.gray[400], colors.gray[600])};
        box-shadow: ${t(
          '0 6px 18px rgba(15, 23, 42, 0.08)',
          '0 8px 20px rgba(0, 0, 0, 0.25)',
        )};
      }

      &:focus {
        outline: none;
        border-color: ${t(colors.blue[500], colors.blue[400])};
        box-shadow: ${focusRing};
      }
    `,
    checkboxWrapper: css`
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      cursor: pointer;
      user-select: none;
      padding: 0.5rem;
      border-radius: 0.75rem;
      transition: all 0.2s ease;

      &:hover {
        background-color: ${t(colors.gray[50], colors.darkGray[900])};
        box-shadow: inset 0 0 0 1px ${panelHairline};
      }
    `,
    checkboxContainer: css`
      width: 100%;
    `,
    checkboxLabelContainer: css`
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      flex: 1;
    `,
    checkbox: css`
      appearance: none;
      width: 1.25rem;
      height: 1.25rem;
      border: 2px solid ${t(colors.gray[300], colors.gray[700])};
      border-radius: 0.4rem;
      background-color: ${controlSurface};
      display: grid;
      place-items: center;
      transition: all 0.2s ease;
      flex-shrink: 0;
      margin-top: 0.125rem;

      &:hover {
        border-color: ${t(colors.gray[400], colors.gray[600])};
      }

      &:checked {
        background: ${t(
          'linear-gradient(145deg, #111827 0%, #334155 100%)',
          'linear-gradient(145deg, #e2e8f0 0%, #cbd5e1 100%)',
        )};
        border-color: ${t(colors.gray[900], colors.gray[200])};
      }

      &:checked::after {
        content: '';
        width: 0.4rem;
        height: 0.6rem;
        border: solid ${t('#fff', colors.gray[900])};
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
        margin-top: -3px;
      }
    `,
    checkboxLabel: css`
      color: ${t(colors.gray[900], colors.gray[100])};
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.4;
      text-align: left;
    `,
    checkboxDescription: css`
      color: ${t(colors.gray[500], colors.gray[400])};
      font-size: 0.8rem;
      line-height: 1.3;
      text-align: left;
    `,
    button: {
      base: css`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: ${tokens.font.fontFamily.sans};
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.01em;
        border-radius: 0.8rem;
        padding: 0.45rem 0.85rem;
        cursor: pointer;
        transition:
          transform 0.12s ease,
          background 0.2s,
          color 0.2s,
          border 0.2s,
          box-shadow 0.2s;
        outline: none;
        border-width: 1px;
        border-style: solid;
        box-shadow: ${t(
          '0 6px 16px rgba(15, 23, 42, 0.1)',
          '0 8px 20px rgba(0, 0, 0, 0.25)',
        )};

        &:hover {
          transform: translateY(-1px);
        }

        &:active {
          transform: translateY(0);
        }
      `,
      variant(variant: ButtonVariant, outline?: boolean, ghost?: boolean) {
        const v = buttonVariants[variant]
        if (ghost) {
          return v.ghost
        }
        if (outline) {
          return v.outline
        }
        return v.solid
      },
    },
    tag: {
      dot: (color: keyof typeof tokens.colors) => css`
        width: ${tokens.size[1.5]};
        height: ${tokens.size[1.5]};
        border-radius: ${tokens.border.radius.full};
        background-color: ${t(
          tokens.colors[color][500],
          tokens.colors[color][500],
        )};
      `,
      base: css`
        display: flex;
        gap: ${tokens.size[1.5]};
        box-sizing: border-box;
        height: ${tokens.size[6.5]};
        background: ${t(
          'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          'linear-gradient(180deg, #202635 0%, #171c27 100%)',
        )};
        color: ${t(colors.gray[700], colors.gray[300])};
        border-radius: ${tokens.border.radius.lg};
        font-size: ${font.size.sm};
        padding: ${tokens.size[1]};
        padding-left: ${tokens.size[1.5]};
        align-items: center;
        font-weight: ${font.weight.medium};
        border: 1px solid ${panelHairline};
        user-select: none;
        position: relative;
        box-shadow: ${t(
          '0 8px 18px rgba(15, 23, 42, 0.08)',
          '0 10px 20px rgba(0, 0, 0, 0.25)',
        )};
        &:focus-visible {
          outline-offset: 2px;
          outline: 2px solid ${t(colors.blue[700], colors.blue[800])};
        }
      `,
      label: css`
        font-size: ${font.size.xs};
      `,
      count: css`
        font-size: ${font.size.xs};
        padding: 0 5px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${t(colors.gray[500], colors.gray[400])};
        background-color: ${t(colors.gray[200], colors.darkGray[300])};
        border-radius: 2px;
        font-variant-numeric: tabular-nums;
        height: ${tokens.size[4.5]};
      `,
    },
    tree: {
      info: css`
        color: ${t(colors.gray[500], colors.gray[500])};
        font-size: ${font.size.xs};
        margin-right: ${size[1]};
      `,
      actionButton: css`
        background-color: transparent;
        color: ${t(colors.gray[500], colors.gray[500])};
        border: none;
        display: inline-flex;
        padding: 0;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        width: ${size[3]};
        height: ${size[3]};
        position: relative;
        z-index: 1;

        &:hover svg {
          color: ${t(colors.gray[600], colors.gray[400])};
        }

        &:focus-visible {
          border-radius: ${border.radius.xs};
          outline: 2px solid ${t(colors.blue[700], colors.blue[800])};
          outline-offset: 2px;
        }
      `,
      expanderContainer: css`
        position: relative;
      `,
      expander: css`
        position: absolute;
        cursor: pointer;
        left: -16px;
        top: 3px;
        & path {
          stroke: ${t(colors.blue[400], colors.blue[300])};
        }
        & svg {
          width: ${size[3]};
          height: ${size[3]};
        }

        display: inline-flex;
        align-items: center;
        transition: all 0.1s ease;
      `,
      expandedLine: (hasBorder: boolean) => css`
        display: block;
        padding-left: 0.75rem;
        margin-left: -0.7rem;
        ${hasBorder
          ? `border-left: 1px solid ${t(colors.blue[400], colors.blue[300])};`
          : ''}
      `,
      collapsible: css`
        cursor: pointer;
        transition: all 0.2s ease;
        &:hover {
          background-color: ${t(colors.gray[100], colors.darkGray[700])};
          border-radius: ${tokens.border.radius.sm};
          padding: 0 ${tokens.size[1]};
        }
      `,
      actions: css`
        display: inline-flex;
        margin-left: ${size[2]};
        gap: ${size[2]};
        align-items: center;
        & svg {
          height: 12px;
          width: 12px;
        }
      `,
      valueCollapsed: css`
        color: ${t(colors.gray[500], colors.gray[400])};
      `,
      valueFunction: css`
        color: ${t(colors.cyan[500], colors.cyan[400])};
      `,
      valueString: css`
        color: ${t(colors.green[500], colors.green[400])};
      `,
      valueNumber: css`
        color: ${t(colors.yellow[500], colors.yellow[400])};
      `,
      valueBoolean: css`
        color: ${t(colors.pink[500], colors.pink[400])};
      `,
      valueNull: css`
        color: ${t(colors.gray[500], colors.gray[400])};
        font-style: italic;
      `,
      valueKey: css`
        color: ${t(colors.blue[400], colors.blue[300])};
      `,
      valueBraces: css`
        color: ${colors.gray[500]};
      `,
      valueContainer: (isRoot: boolean) => css`
        display: block;
        margin-left: ${isRoot ? '0' : '1rem'};

        &:not(:hover) .actions {
          display: none;
        }

        &:hover .actions {
          display: inline-flex;
        }
      `,
    },
    header: {
      row: css`
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: ${tokens.size[2.5]} ${tokens.size[3]};
        gap: ${tokens.size[2.5]};
        border-bottom: 1px solid ${panelHairline};
        background: ${panelSurface};
        box-shadow: ${t(
          '0 8px 20px rgba(15, 23, 42, 0.06)',
          '0 10px 26px rgba(0, 0, 0, 0.28)',
        )};
        backdrop-filter: blur(12px);
        align-items: center;
      `,
      logoAndToggleContainer: css`
        display: flex;
        gap: ${tokens.size[3]};
        align-items: center;
        & > button {
          padding: 0;
          background: transparent;
          border: none;
          display: flex;
          gap: ${size[0.5]};
          flex-direction: column;
        }
      `,
      logo: css`
        cursor: pointer;
        display: flex;
        flex-direction: column;
        background-color: transparent;
        border: none;
        gap: ${tokens.size[0.5]};
        padding: 0;
        &:hover {
          opacity: 0.7;
        }
        &:focus-visible {
          outline-offset: 4px;
          border-radius: ${border.radius.xs};
          outline: 2px solid ${colors.blue[800]};
        }
      `,
      tanstackLogo: css`
        font-size: ${font.size.md};
        font-weight: ${font.weight.bold};
        line-height: ${font.lineHeight.xs};
        white-space: nowrap;
        color: ${t(colors.gray[700], colors.gray[300])};
      `,
      flavorLogo: (flavorLight: string, flavorDark: string) => css`
        font-weight: ${font.weight.semibold};
        font-size: ${font.size.xs};
        background: linear-gradient(to right, ${t(flavorLight, flavorDark)});
        background-clip: text;
        -webkit-background-clip: text;
        line-height: 1;
        -webkit-text-fill-color: transparent;
        white-space: nowrap;
      `,
    },
    section: {
      main: css`
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: ${t(
          'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          'linear-gradient(180deg, #1f2634 0%, #171d29 100%)',
        )};
        border: 1px solid ${panelHairline};
        border-radius: 1rem;
        box-shadow: ${softShadow};
      `,
      title: css`
        font-size: 1rem;
        font-weight: 600;
        color: ${t(colors.gray[900], colors.gray[100])};
        margin: 0 0 0.75rem 0;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid ${t(colors.gray[200], colors.gray[800])};
        display: flex;
        align-items: center;
        gap: 0.5rem;
        text-align: left;
      `,
      icon: css`
        height: 18px;
        width: 18px;
        & > svg {
          height: 100%;
          width: 100%;
        }
        color: ${t(colors.gray[700], colors.gray[400])};
      `,
      description: css`
        color: ${t(colors.gray[500], colors.gray[400])};
        font-size: 0.8rem;
        margin: 0 0 1rem 0;
        line-height: 1.4;
        text-align: left;
      `,
    },
    mainPanel: {
      panel: (withPadding: boolean) => css`
        padding: ${withPadding ? tokens.size[3] : 0};
        background: ${t(
          'radial-gradient(circle at top right, rgba(59, 130, 246, 0.08), transparent 48%), linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          'radial-gradient(circle at top right, rgba(96, 165, 250, 0.18), transparent 42%), linear-gradient(180deg, #121722 0%, #0f141d 100%)',
        )};
        border-radius: ${withPadding ? border.radius['2xl'] : 0};
        overflow-y: auto;
        height: 100%;
      `,
    },
  }
}

export function useStyles() {
  const { theme } = useTheme()
  const [styles, setStyles] = createSignal(stylesFactory(theme()))
  createEffect(() => {
    setStyles(stylesFactory(theme()))
  })
  return styles
}
