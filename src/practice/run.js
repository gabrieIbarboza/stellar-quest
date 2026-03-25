import level2HomeDomain from './level2-home-domain.js';

(async () => {
    try {
        await level2HomeDomain();
    } catch (error) {
        console.error('Error executing level2HomeDomain:', error);
    }
})();