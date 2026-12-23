<script lang="ts">
	let { form } = $props();
</script>

<section class="card login">
	<h1>Sign in</h1>
	<form class="form" method="POST" action="?/login">
		<label>Username <input name="username" autocomplete="username" autocapitalize="off" required value={form?.username ?? ''} /></label>
		<label>Password <input type="password" name="password" autocomplete="current-password" required /></label>
		<button class="button">Sign in</button>
		<p role="alert">{form?.message ?? ''}</p>
	</form>
	<a href="/">← Back to site</a>
</section>
