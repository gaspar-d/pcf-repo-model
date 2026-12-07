// @vitest-environment jsdom
// Example unit test: copy this pattern for your control. Run with `npm test`.
import { describe, expect, it, vi } from "vitest";
import { IInputs } from "./generated/ManifestTypes";
import { TextInput } from "./index";

/** Minimal fake of the context Power Apps passes to the control. Add only what your control reads. */
function fakeContext(value: string | null, disabled = false) {
    return {
        parameters: { value: { raw: value, attributes: { DisplayName: "Account name" } } },
        mode: { isControlDisabled: disabled },
    } as unknown as ComponentFramework.Context<IInputs>;
}

function render(context: ComponentFramework.Context<IInputs>) {
    const control = new TextInput();
    const container = document.createElement("div");
    const notify = vi.fn();
    control.init(context, notify, {}, container);
    control.updateView(context);
    return { control, notify, input: container.querySelector("input") as HTMLInputElement };
}

describe("TextInput", () => {
    it("shows the value with an accessible name", () => {
        const { input } = render(fakeContext("hello"));
        expect(input.value).toBe("hello");
        expect(input.getAttribute("aria-label")).toBe("Account name");
    });

    it("sends the typed value back to the form", () => {
        const { control, input, notify } = render(fakeContext("old"));
        input.value = "new";
        input.dispatchEvent(new Event("change"));
        expect(notify).toHaveBeenCalledOnce();
        expect(control.getOutputs()).toEqual({ value: "new" });
    });
});
