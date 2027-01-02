import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Keyboard, Platform, ScrollView, TextInput, View } from 'react-native';

const FocusContext = createContext(null);

export function FormInput(props) {
    const focus = useContext(FocusContext);
    const input = useRef(null);
    return (
        <TextInput
            {...props}
            ref={input}
            onFocus={event => {
                focus?.(input.current);
                props.onFocus?.(event);
            }}
            onBlur={event => {
                focus?.(null);
                props.onBlur?.(event);
            }}
        />
    );
}

// Only reserve the part of the keyboard that overlaps this screen.
// Some Android devices already resize the window when the keyboard opens.
export default function KeyboardScroll({ as: Component = undefined, ...props }) {
    const List = Component || ScrollView;
    const frame = useRef(null);
    const list = useRef(null);
    const active = useRef(null);
    const offset = useRef(0);
    const [inset, setInset] = useState(0);

    function reveal() {
        const field = active.current;
        if (!field || Platform.OS === 'web') return;
        const keyboard = Keyboard.metrics();
        frame.current?.measureInWindow((x, top, width, height) => {
            if (active.current !== field || !height) return;
            const bottom = Math.min(top + height, keyboard?.screenY ?? top + height);
            setInset(Math.max(0, top + height - bottom));

            field.measureInWindow((left, y, w, h) => {
                if (active.current !== field || !h) return;
                const below = y + h + 24 - bottom;
                const above = y - top - 32;
                const delta = below > 0 ? below : Math.min(above, 0);
                if (Math.abs(delta) < 2) return;
                const target = Math.max(0, offset.current + delta);
                if (list.current?.scrollToOffset) {
                    list.current.scrollToOffset({ offset: target, animated: true });
                } else {
                    list.current?.scrollTo({ y: target, animated: true });
                }
            });
        });
    }

    useEffect(() => {
        if (Platform.OS === 'web') return;
        const show = Keyboard.addListener('keyboardDidShow', reveal);
        const hide = Keyboard.addListener('keyboardDidHide', () => setInset(0));
        return () => {
            show.remove();
            hide.remove();
        };
    }, []);

    return (
        <FocusContext.Provider value={field => {
            active.current = field;
            if (field) requestAnimationFrame(reveal);
        }}>
            <View ref={frame} collapsable={false} style={{ flex: 1 }} onLayout={reveal}>
                <List
                    {...props}
                    ref={list}
                    style={{ flex: 1, marginBottom: inset }}
                    onLayout={reveal}
                    onScroll={event => { offset.current = event.nativeEvent.contentOffset.y; }}
                    scrollEventThrottle={16}
                    keyboardShouldPersistTaps="handled"
                />
            </View>
        </FocusContext.Provider>
    );
}
