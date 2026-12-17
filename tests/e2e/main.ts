import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(BasicDemo).mount('#app');

const features = document.createElement('div');
features.id = 'features';
document.body.appendChild(features);
createApp(FeaturesDemo).mount(features);

if (new URLSearchParams(window.location.search).has('coverage')) {
  const coverage = document.createElement('div');
  coverage.id = 'coverage';
  document.body.appendChild(coverage);
  createApp(CoverageDemo).mount(coverage);
}
