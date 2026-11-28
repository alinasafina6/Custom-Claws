// Initialize the canvas and assign it to the HTML element
const canvas = new fabric.Canvas('nailCanvas');

// Start with the Almond shape as the default
let baseNail = new fabric.Path('M 80 0 C 140 20 160 150 160 250 C 160 350 0 350 0 250 C 0 150 20 20 80 0 Z', {
    left: 120,
    top: 100,
    fill: '#fce4ec', 
    selectable: false, // Prevents the user from moving the nail itself
    evented: false // Prevents the base nail from intercepting clicks
});

// Add the nail to the canvas
canvas.add(baseNail);


// Function to swap the nail shape
function changeShape(shapeType) {
    // Remember current color before deleting old shape
    let currentColor = baseNail.get('fill');
    
    // Remove old nail from canvas
    canvas.remove(baseNail);
    
    // Define the standard properties every shape shares
    let commonProps = {
        left: 120,
        top: 100,
        fill: currentColor,
        selectable: false,
        evented: false
    };

    // Draw new requested shape:
    if (shapeType === 'oval') {
        // Starts straight, curves at the very top
        baseNail = new fabric.Path('M 0 100 C 0 0 160 0 160 100 L 160 250 C 160 350 0 350 0 250 Z', commonProps);
    } else if (shapeType === 'square') {
        // Flat top, sharp 90-degree corners
        baseNail = new fabric.Path('M 0 0 L 160 0 L 160 250 C 160 350 0 350 0 250 Z', commonProps);
    } else if (shapeType === 'soft_square') {
        // Flat top, rounded corners using Quadratic curves (Q)
        baseNail = new fabric.Path('M 20 0 L 140 0 Q 160 0 160 20 L 160 250 C 160 350 0 350 0 250 L 0 20 Q 0 0 20 0 Z', commonProps);
    } else if (shapeType === 'almond') {
        // Smooth continuous curve from the tip all the way down
        baseNail = new fabric.Path('M 80 0 C 140 20 160 150 160 250 C 160 350 0 350 0 250 C 0 150 20 20 80 0 Z', commonProps);
    } else if (shapeType === 'coffin') {
        // Flat tip at the top, angled straight sides
        baseNail = new fabric.Path('M 40 0 L 120 0 L 160 250 C 160 350 0 350 0 250 Z', commonProps);
    } else if (shapeType === 'stiletto') {
        // Sharp point at the top, angled straight sides
        baseNail = new fabric.Path('M 80 0 L 160 250 C 160 350 0 350 0 250 Z', commonProps);
    }
    
    // Add new nail
    canvas.add(baseNail);

    // Push it to the very back layer under decals
    canvas.sendToBack(baseNail); 

    // Tell browser to repaint the canvas 
    canvas.renderAll();
}

// Function to change the base color
function changePolishColor(colorHex) {
    baseNail.set('fill', colorHex);
    canvas.renderAll();
}

// Function to add a draggable decoration
function addRhinestone() {
    const rhinestone = new fabric.Circle({
        left: 160,
        top: 300,
        radius: 15,
        fill: '#e0f7fa',
        stroke: '#00bcd4',
        strokeWidth: 2,
        selectable: true,
        hasControls: true // Allows resizing and rotating
    });
    
    canvas.add(rhinestone);
    
    // Make it the active selected object immediately
    canvas.setActiveObject(rhinestone);
}

// Function to add a straight line/stripe
function addStripe() {
    const stripe = new fabric.Line([0, 0, 100, 0], {
        left: 150,
        top: 250,
        stroke: '#ffffff', // White stripe
        strokeWidth: 10,
        selectable: true,
        hasControls: true
    });
    
    canvas.add(stripe);
    canvas.setActiveObject(stripe);
}

// Function to add a scalable star decal
function addStarDecal() {
    const star = new fabric.Text('⭐', {
        left: 170,
        top: 200,
        fontSize: 40,
        selectable: true,
        hasControls: true
    });
    
    canvas.add(star);
    canvas.setActiveObject(star);
}



// Function to export the finished design as an image
function exportDesign() {
    // 1. Deselect any active objects so the blue selection boxes don't show up in the photo
    canvas.discardActiveObject();
    canvas.renderAll();

    // 2. Convert the canvas into a transparent PNG data URL
    const designImageURL = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 1 // You can increase this (e.g., 2) for higher resolution exports
    });

    // 3. For now, log it and alert the user. 
    // Later, we will use fetch() to send this string to your Flask app.
    console.log("Image Data URL:", designImageURL);
    alert("Design exported successfully! Check your browser console to see the raw image data.");
}