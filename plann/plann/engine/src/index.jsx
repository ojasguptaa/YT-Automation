import React from 'react'; import {registerRoot, Composition} from 'remotion'; import {Film, FRAMES} from './Film.jsx';
registerRoot(() => <Composition id="short" component={Film} width={1080} height={1920} fps={30} durationInFrames={FRAMES} defaultProps={{res: 1, captions: true, test: null}} />);
