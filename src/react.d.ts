import type * as React from "react";
import type {
  IconElement,
  CircleButtonElement,
  TypographyVariant,
  SelectElement,
  SelectOption,
  ValueElement,
  ChoiceElement,
  DialogElement,
  TabsElement,
  ButtonElement,
  PickerElement,
  SliderElement,
} from "./index.js";
type Props<T extends HTMLElement> = React.HTMLAttributes<T> &
  React.RefAttributes<T>;
type FieldProps<T extends HTMLElement> = Props<T> & {
  label?: string;
  grey?: boolean;
  len?: number;
  "hide-native-label"?: boolean;
  name?: string;
  value?: string;
  type?: string;
  placeholder?: string;
  description?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  maxlength?: number;
  min?: number;
  max?: number;
  step?: number;
};
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "s24-button": Props<ButtonElement> & {
        variant?: "primary" | "secondary" | "danger";
        size?: "default" | "small" | "icon";
        type?: "button" | "submit" | "reset";
        label?: string;
        disabled?: boolean;
        loading?: boolean;
        block?: boolean;
        rounded?: boolean;
      };
      "s24-circle-button": Props<CircleButtonElement> & {
        variant?: "primary" | "secondary" | "danger";
        size?: "small" | "medium" | "large";
        label: string;
        icon?: string;
        disabled?: boolean;
        loading?: boolean;
        "light-grey"?: boolean;
        type?: "button" | "submit" | "reset";
      };
      "s24-input": FieldProps<ValueElement>;
      "s24-textarea": FieldProps<ValueElement>;
      "s24-date-picker": Omit<FieldProps<PickerElement>, "min" | "max"> & {
        min?: string;
        max?: string;
        locale?: string;
      };
      "s24-time-picker": Omit<FieldProps<PickerElement>, "min" | "max"> & {
        min?: string;
        max?: string;
        "minute-step"?: number;
        locale?: string;
      };
      "s24-slider": FieldProps<SliderElement> & {
        valueAsNumber?: number;
        "hide-value"?: boolean;
        "start-label"?: string;
        "middle-label"?: string;
        "end-label"?: string;
        suffix?: string;
        locale?: string;
      };
      "s24-select": FieldProps<SelectElement> & {
        options?: SelectOption[];
        variant?: "dropdown";
      };
      "s24-checkbox": FieldProps<ChoiceElement> & { checked?: boolean };
      "s24-radio": FieldProps<ChoiceElement> & { checked?: boolean };
      "s24-switch": FieldProps<ChoiceElement> & { checked?: boolean };
      "s24-island": Props<HTMLElement> & {
        heading?: string;
        description?: string;
      };
      "s24-well": Props<HTMLElement> & {
        dark?: boolean;
        white?: boolean;
        grey?: boolean;
        grey2?: boolean;
        grey3?: boolean;
        grey4?: boolean;
        light?: boolean;
        "no-padding"?: boolean;
        row?: boolean;
        "center-y"?: boolean;
        "space-between"?: boolean;
        radius?:
          | "small"
          | "medium"
          | "large"
          | "rounded"
          | "noBorderTopMedium"
          | "noBorderBottomMedium";
      };
      "s24-space": Props<HTMLElement> & {
        top?: string | number;
        bottom?: string | number;
        left?: string | number;
        right?: string | number;
        type?: "inner" | "outer" | "padding" | "margin";
        row?: boolean;
        "center-x"?: boolean;
        "center-y"?: boolean;
        "space-between"?: boolean;
        flex?: number;
      };
      "s24-screen": Props<HTMLElement> & {
        padding?: "standard" | "none";
        tone?: "surface";
      };
      "s24-stack": Props<HTMLElement> & {
        direction?: "row";
        columns?: string;
        gap?: "small" | "large" | "none";
      };
      "s24-icon": Props<IconElement> & {
        name?: string;
        size?: number;
        label?: string;
        color?: string;
      };
      "s24-typography": Omit<Props<HTMLElement>, "title"> & {
        variant?: TypographyVariant;
        variants?: TypographyVariant;
        text?: string;
        bold?: boolean;
        medium?: boolean;
        thin?: boolean;
        black?: boolean;
        italic?: boolean;
        title?: boolean;
        inversion?: boolean;
        grey?: boolean;
        green?: boolean;
        blue?: boolean;
        red?: boolean;
        color?: string;
        align?: "left" | "right" | "center";
        left?: boolean;
        right?: boolean;
        center?: boolean;
        "list-item"?: boolean;
      };
      "s24-text": Props<HTMLElement> & {
        variant?: "page" | "title" | "caption";
        muted?: boolean;
      };
      "s24-tabs": Props<TabsElement> & { value?: string };
      "s24-tab": Props<HTMLElement> & {
        value?: string;
        panel?: string;
        disabled?: boolean;
      };
      "s24-dialog": Props<DialogElement> & {
        heading?: string;
        description?: string;
        open?: boolean;
        "close-label"?: string;
      };
      "s24-badge": Props<HTMLElement> & {
        tone?: "neutral" | "success" | "warning" | "error" | "info";
      };
      "s24-divider": Props<HTMLElement>;
      "s24-row": Props<HTMLElement> & {
        heading?: string;
        description?: string;
        interactive?: boolean;
        selected?: boolean;
        disabled?: boolean;
        last?: boolean;
      };
      "s24-empty": Props<HTMLElement> & {
        size?: number;
        heading?: string;
        description?: string;
      };
    }
  }
}
export {};
