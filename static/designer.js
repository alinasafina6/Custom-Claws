// Initialize the canvas and assign it to the HTML element
const canvas = new fabric.Canvas('nailCanvas');

// Create a base nail shape (using an ellipse for an "almond" shape prototype)
const baseNail = new fabric.Ellipse({
    left: 100,
    top: 150,
    rx: 80,       // width radius
    ry: 180,      // height radius
    fill: '#fce4ec', // default color
    selectable: false, // Prevents the user from moving the nail itself
    evented: false     // Prevents the base nail from intercepting clicks
});

// Add the nail to the canvas
canvas.add(baseNail);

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