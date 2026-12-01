import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';

createApp(BasicDemo).mount('#app');

const features = document.createElement('div');
features.id = 'features';
document.body.appendChild(features);
createApp(FeaturesDemo).mount(features);
