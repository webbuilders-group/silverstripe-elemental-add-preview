import React from 'react';
import PopoverOptionSet from './PopoverOptionSet';

export default (AddElementPopover) => {
    return function AddElementPopoverHOC(props) {
        const newProps = {
            ...props,
            PopoverOptionSetComponent: PopoverOptionSet(props.elementTypes),
        };

        return <AddElementPopover {...newProps} />;
    };
};
