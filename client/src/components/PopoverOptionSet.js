import React from 'react';
import { loadComponent } from 'lib/Injector';
import elementOptionButtonHOC from './ElementOptionButton';

const PopoverOptionSetComponent = loadComponent('PopoverOptionSet');
export default (elementTypes) => {
    return function PopoverOptionSetHOC(props) {
        const buttons = [...props.buttons];
        buttons.forEach((button, index) => {
            const elementType = elementTypes.find((item) => {
                return (item.name == button.key);
            });

            buttons[index].buttonProps = (buttons[index].buttonProps || {});

            if (elementType) {
                buttons[index].buttonProps.preview_image = elementType.preview_image;
                buttons[index].buttonProps.preview_description = elementType.preview_description;
            }

            buttons[index].buttonProps.isEven = ((index + 1) % 2 != 0);
        });

        const newProps = {
            ...props,
            buttons,
            ButtonComponent: elementOptionButtonHOC(props.ButtonComponent, props.target),
        };

        return <PopoverOptionSetComponent {...newProps} />;
    };
};
