import { mount } from 'svelte';
import './dev.scss';
import App from './App.svelte';

const target = document.getElementById('app');
if (!target) throw new Error('Missing #app');

mount(App, { target });
