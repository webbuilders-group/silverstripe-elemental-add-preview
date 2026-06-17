import Injector from 'lib/Injector';
import AddElementPopover from '../components/AddElementPopover';

Injector.transform('element-preview-transform', (updater) => {
    updater.component('AddElementPopover', AddElementPopover);
});
