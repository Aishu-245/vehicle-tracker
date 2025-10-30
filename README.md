# Vehicle Movement Tracker

A real-time vehicle tracking application built with React and TypeScript that simulates vehicle movement on a map. The application displays a vehicle's live position and draws its route using predefined coordinates.

## Features

- Interactive map display using Leaflet
- Real-time vehicle movement simulation
- Route visualization with polylines
- Playback controls:
  - Play/Pause: Control vehicle movement
  - Stop: Halt the vehicle at current position
  - Reset: Return to starting position
- Speed control options:
  - Slower (0.5x)
  - Normal (1x)
  - Faster (up to 4x)
- Real-time display of:
  - Current coordinates
  - Timestamp
  - Movement speed
- Responsive design for both desktop and mobile

## Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (version 14.0 or higher)
- npm (usually comes with Node.js)

## Installation

1. Clone the repository or download the source code
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

## Project Structure

```
vehicle-tracker/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── MapView.tsx        # Map display component
│   │   └── ControlPanel.tsx   # Vehicle controls UI
│   ├── data/
│   │   └── dummy-route.json   # Route coordinates data
│   ├── types/
│   │   └── types.ts           # TypeScript interfaces
│   ├── App.tsx               # Main application component
│   └── index.tsx            # Application entry point
└── package.json
```

## Technologies Used

- React 18
- TypeScript
- Leaflet Maps
- React-Leaflet
- CSS3 for styling

## Route Information

The application simulates a vehicle moving through Hyderabad, India:
- Starting Point: Near Nampally
- Ending Point: Near Secunderabad
- Route Length: Approximately 5-6 kilometers
- Time Interval: 30 seconds between points
- Total Duration: 7 minutes (simulation time)

## Features In Detail

### Map Controls
- The map can be zoomed and panned using mouse or touch controls
- Vehicle position is marked with a standard marker
- Route is displayed as a blue polyline

### Playback Controls
1. **Movement Controls**
   - Play/Pause Button: Start or pause vehicle movement
   - Stop Button: Stop movement at current position
   - Reset Button: Return vehicle to start position

2. **Speed Controls**
   - Slower (🐢): Decrease speed (minimum 0.5x)
   - Normal: Set speed to 1x
   - Faster (🐰): Increase speed (maximum 4x)

### Display Information
- Current coordinates (latitude/longitude)
- Current timestamp
- Movement speed multiplier

## Customization

The route can be customized by modifying the `dummy-route.json` file in the `src/data` directory. Each point requires:
- latitude
- longitude
- timestamp

Example format:
```json
{
    "latitude": 17.385044,
    "longitude": 78.486671,
    "timestamp": "2024-07-20T10:00:00Z"
}
```

## Browser Support

The application is compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Mobile Support

The application is responsive and works on:
- iOS Safari
- Android Chrome
- Other mobile browsers
