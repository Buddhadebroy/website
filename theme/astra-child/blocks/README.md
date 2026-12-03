# Global custom blocks

Custom blocks are registered globally and remain available in the editor for every brand. Never gate block registration by the active brand.

Create each reusable block in `blocks/{block-name}/`. Keep its `block.json`, render code, CSS, JS, and documentation together. Only create a custom block when Kadence Blocks cannot reasonably provide the needed reusable functionality.

Brand-specific presentation/behavior belongs in `brands/{brand}/style.css` and `script.js`; graphic-specific implementation belongs in `graphics/{graphic-name}/`.
