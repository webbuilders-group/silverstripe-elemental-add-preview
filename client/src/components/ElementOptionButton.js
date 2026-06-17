import React, { useRef, useState } from 'react';
import { Popover, PopoverBody } from 'reactstrap';
import i18n from 'i18n';

export default (ButtonComponent, parentTarget) => {
    return function ElementOptionButton(props) {
        const ref = useRef();
        const [popupOpen, setPopupOpen] = useState(false);
        const id = (props.id || parentTarget + '_' + props.children.replace(/([^A-Za-z0-9]+)/g, '_'));

        const newProps = {
            ...props,
            id,
            onMouseEnter: (e) => {
                if (props.onMouseEnter) {
                    props.onMouseEnter(e);
                }

                setPopupOpen(true);
            },
            onMouseLeave: (e) => {
                if (props.onMouseLeave) {
                    props.onMouseLeave(e);
                }

                setPopupOpen(false);
            },
        };

        return (
            <div className="popover-option-set__item">
                <ButtonComponent ref={ref} {...newProps} />

                <Popover target={id} placement={(props.isEven ? 'left' : 'right')} trigger="legacy" isOpen={popupOpen}>
                    <PopoverBody className="element-preview-popup">
                        {(
                            props.preview_image ?
                                <img src={props.preview_image} alt="Preview" width="242" loading="lazy" /> :
                                <div className="element-preview-placeholder">{i18n._t('WebbuildersGroup\\ElementalAddPreview\\ElementOptionButton.NO_PREVIEW', 'No preview available')}</div>
                        )}

                        <p className="element-preview-title">
                            <i className={'icon ' + props.icon} />
                            <strong>{props.children}</strong>
                        </p>

                        {(
                            props.preview_description ?
                                <p className="element-preview-description">{props.preview_description}</p> :
                                null
                        )}
                    </PopoverBody>
                </Popover>
            </div>
        );
    };
};
