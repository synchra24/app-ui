// Protocol v1 validation; parity is verified against the mobile bridge.
export const contentSheetEvent = 'app.sheet.open';
export const contentSheetCloseEvent = 'app.sheet.close';
const object = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const text = (value, max = 500) => typeof value === 'string' && value.length <= max;
const optionalText = (value, max = 500) => value === undefined || text(value, max);
const optionalBoolean = (value) => value === undefined || typeof value === 'boolean';
const namePattern = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;
/** Strict, bounded native content protocol. HTML, executable code and arbitrary native props are never accepted. */
export function parseSheetDefinition(value) {
    if (!object(value) ||
        value.version !== 1 ||
        !text(value.title) ||
        !value.title.trim() ||
        !optionalText(value.description, 2000))
        return null;
    try {
        if (JSON.stringify(value).length > 131072)
            return null;
    }
    catch {
        return null;
    }
    const names = new Set();
    let count = 0;
    const nodes = (items, depth) => {
        if (!Array.isArray(items) || depth > 4)
            return false;
        return items.every((node) => {
            if (!object(node) || ++count > 100)
                return false;
            if (node.type === 'divider')
                return true;
            if (node.type === 'text')
                return (text(node.text, 8000) &&
                    (node.tone === undefined || ['default', 'secondary'].includes(node.tone)));
            if (node.type === 'section')
                return (text(node.title) &&
                    optionalText(node.description, 2000) &&
                    nodes(node.children, depth + 1));
            if (!['input', 'select', 'toggle'].includes(node.type) ||
                !text(node.name, 64) ||
                !namePattern.test(node.name) ||
                names.has(node.name) ||
                !text(node.label) ||
                !optionalText(node.description, 2000) ||
                !optionalText(node.placeholder) ||
                !optionalBoolean(node.required) ||
                !optionalBoolean(node.disabled))
                return false;
            names.add(node.name);
            if (node.type === 'toggle')
                return optionalBoolean(node.value);
            if (!optionalText(node.value, 8000))
                return false;
            if (node.type === 'input')
                return (optionalBoolean(node.multiline) &&
                    (node.maxLength === undefined ||
                        (Number.isSafeInteger(node.maxLength) &&
                            node.maxLength > 0 &&
                            node.maxLength <= 8000)));
            if (!Array.isArray(node.options) || !node.options.length || node.options.length > 200)
                return false;
            const options = new Set();
            return (node.options.every((o) => {
                if (!object(o) ||
                    !text(o.value, 256) ||
                    !text(o.label) ||
                    !optionalBoolean(o.disabled) ||
                    options.has(o.value))
                    return false;
                options.add(o.value);
                return true;
            }) &&
                (node.value === undefined ||
                    node.options.some((o) => o.value === node.value && !o.disabled)));
        });
    };
    if (!nodes(value.content, 0) ||
        !Array.isArray(value.actions) ||
        !value.actions.length ||
        value.actions.length > 3)
        return null;
    const actionIds = new Set();
    if (!value.actions.every((a) => {
        if (!object(a) ||
            !text(a.id, 64) ||
            !namePattern.test(a.id) ||
            actionIds.has(a.id) ||
            !text(a.label) ||
            !['submit', 'cancel', 'reset'].includes(a.kind) ||
            !optionalBoolean(a.primary))
            return false;
        actionIds.add(a.id);
        return true;
    }))
        return null;
    const definition = JSON.parse(JSON.stringify(value));
    if (value.resetValues !== undefined &&
        (!object(value.resetValues) || !validSheetValues(definition, value.resetValues, false)))
        return null;
    return definition;
}
export function sheetFields(definition) {
    const result = [];
    const visit = (nodes) => nodes.forEach((node) => {
        if (node.type === 'section')
            visit(node.children);
        else if ('name' in node)
            result.push(node);
    });
    visit(definition.content);
    return result;
}
export function initialSheetValues(definition) {
    return Object.fromEntries(sheetFields(definition).map((node) => [
        node.name,
        node.value ?? (node.type === 'toggle' ? false : ''),
    ]));
}
export function validSheetValues(definition, values, required = true) {
    if (!object(values))
        return false;
    const fields = sheetFields(definition);
    if (Object.keys(values).some((key) => !fields.some((field) => field.name === key)))
        return false;
    return fields.every((field) => {
        const value = values[field.name];
        if (value === undefined)
            return !required;
        if (field.type === 'toggle')
            return typeof value === 'boolean' && (!field.disabled || value === (field.value ?? false));
        if (!text(value, field.type === 'input' ? field.maxLength ?? 8000 : 256) ||
            (required && field.required && !value.trim()))
            return false;
        if (field.disabled && value !== (field.value ?? ''))
            return false;
        return (field.type !== 'select' ||
            (value === '' && (!required || !field.required)) ||
            field.options.some((o) => o.value === value && !o.disabled));
    });
}
