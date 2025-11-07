# 3D Model Display Instructions

## Overview
The website uses Google's `<model-viewer>` component to display 3D models. Currently, the 3D models are in ZIP files and need to be extracted and converted to a web-compatible format.

## Supported Formats
- **GLTF** (.gltf) - Recommended
- **GLB** (.glb) - Recommended (binary version of GLTF)
- **USDZ** (.usdz) - For iOS AR

## Steps to Display 3D Models

### 1. Extract the ZIP Files
Extract the following ZIP files:
- `ARTIFACTS/Cultural/Anime/naruto-3d-scan.zip`
- `ARTIFACTS/Cultural/Anime/the-going-merry-one-piece-game-ready.zip`

### 2. Convert to GLTF/GLB Format

#### Option A: Using Blender (Free)
1. Download and install [Blender](https://www.blender.org/)
2. Open Blender
3. File → Import → Select your model format (OBJ, FBX, etc.)
4. File → Export → glTF 2.0
5. Choose `.glb` format (binary, single file)
6. Save to the same folder as the ZIP files

#### Option B: Using Online Converters
- [AnyConv](https://anyconv.com/) - Supports many formats
- [GLTF Converter](https://products.aspose.app/3d/conversion) - Online GLTF converter

#### Option C: Using Command Line Tools
If you have Node.js installed:
```bash
npm install -g gltf-pipeline
gltf-pipeline input.obj -o output.glb
```

### 3. Place Files in Correct Location
After conversion, place the files here:
- `ARTIFACTS/Cultural/Anime/naruto-3d-scan.glb` (or .gltf)
- `ARTIFACTS/Cultural/Anime/going-merry.glb` (or .gltf)

### 4. Update File Paths in HTML (if needed)
If your converted files have different names, update the `src` attribute in `index.html`:
```html
<model-viewer src="ARTIFACTS/Cultural/Anime/your-file-name.glb" ...>
```

## Features of the 3D Viewer
- **Camera Controls**: Click and drag to rotate, scroll to zoom
- **Auto-rotate**: Models automatically rotate when idle
- **AR Support**: View models in Augmented Reality (mobile devices)
- **Shadows**: Realistic lighting and shadows

## Troubleshooting

### Model Not Displaying
1. Check browser console for errors
2. Verify file path is correct
3. Ensure file format is GLTF or GLB
4. Check file size (large files may take time to load)

### Model Looks Wrong
- Try adjusting the `exposure` attribute in the model-viewer tag
- Check if textures/materials are included in the GLB file
- Ensure all texture files are in the same directory

### Performance Issues
- Use GLB format (binary, smaller file size)
- Optimize model complexity
- Compress textures

## Additional Resources
- [Model Viewer Documentation](https://modelviewer.dev/)
- [GLTF Specification](https://www.khronos.org/gltf/)
- [Blender Tutorials](https://www.blender.org/support/tutorials/)


