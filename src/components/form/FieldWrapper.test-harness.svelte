<script lang="ts">
	import FieldWrapper from "./FieldWrapper.svelte";
	import TextField from "../../primitives/fields/TextField.svelte";
</script>

<FieldWrapper
	id="email-field"
	label="Email"
	description="Used for sign-in."
	error="Enter a valid email."
	required
>
	<TextField name="email" value="" />
</FieldWrapper>
