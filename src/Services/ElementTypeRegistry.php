<?php
namespace WebbuildersGroup\ElementalAddPreview\Services;

use DNADesign\Elemental\Models\BaseElement;
use DNADesign\Elemental\Services\ElementTypeRegistry as Elemental_ElementTypeRegistry;
use SilverStripe\Core\Manifest\ModuleResourceLoader;

class ElementTypeRegistry extends Elemental_ElementTypeRegistry
{
    /**
     * {@inheritDoc}
     */
    public function registerElement($elementClass)
    {
        parent::registerElement($elementClass);

        /** @var BaseElement $singleton */
        $singleton = singleton($elementClass);
        if ($singleton instanceof BaseElement) {
            $position = count($this->elementTypes) - 1;
            $this->elementTypes[$position]['preview_description'] = $singleton->i18n_classDescription();
            $this->elementTypes[$position]['preview_image'] = ModuleResourceLoader::resourceURL($singleton->config()->preview_image);
        }

        return $this;
    }
}
