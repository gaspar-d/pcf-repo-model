import { IInputs, IOutputs } from "./generated/ManifestTypes";

/**
 * Sample field control: a text input bound to a text column.
 * Replace the body with your own control, keeping the accessibility basics:
 * an accessible name, keyboard use, and the disabled / read-only state from the form.
 */
export class TextInput implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _input!: HTMLInputElement;
    private _value = "";
    private _notifyOutputChanged!: () => void;

    private readonly _onChange = (): void => {
        this._value = this._input.value;
        this._notifyOutputChanged();
    };

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this._notifyOutputChanged = notifyOutputChanged;

        const wrapper = document.createElement("div");
        wrapper.className = "textinput-container";

        this._input = document.createElement("input");
        this._input.type = "text";
        this._input.className = "textinput-input";
        // Accessible name for screen readers: the column's label on the form.
        this._input.setAttribute("aria-label", context.parameters.value.attributes?.DisplayName || "Text");
        this._input.addEventListener("change", this._onChange);

        wrapper.appendChild(this._input);
        container.appendChild(wrapper);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._value = context.parameters.value.raw ?? "";
        this._input.value = this._value;
        this._input.disabled = context.mode.isControlDisabled;
        this._input.setAttribute("aria-disabled", String(context.mode.isControlDisabled));
    }

    public getOutputs(): IOutputs {
        return { value: this._value };
    }

    public destroy(): void {
        this._input.removeEventListener("change", this._onChange);
    }
}
