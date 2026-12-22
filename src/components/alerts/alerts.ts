import { stack } from "@svelte-put/async-stack";
import Alert from "./Alert.svelte";
import { alertTimeout } from '../../lib/constants/ui.js';

export const alerts = stack({ timeout: alertTimeout })
  // add a minimalistic variant config
  .addVariant("info", {
    id: "counter",
    component: Alert,
    props: {
      content: "This is an info alert",
    },
  })
  // add a verbose variant config
  .addVariant("error", {
    id: "counter",
    component: Alert,
    props: {
      content: "This is an error alert",
    },
  })
  .addVariant("success", {
    id: "counter",
    component: Alert,
    props: {
      content: "This is a success alert",
    },
  })
  .addVariant("warning", {
    id: "counter",
    component: Alert,
    props: {
      content: "This is a warning alert",
    },
  })
  .addVariant("confirmation", {
    id: "counter",
    component: Alert,
    props: {
      title: "",
      description: "",
      confirmLabel: "Yes",
      cancelLabel: "No",
    },
  })
  // build the actual stack
  .build();
