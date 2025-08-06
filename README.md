# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.
# NGO---webapp

## Using the Public Folder for Images

- Place your images in the `public` folder at the root of the project (`NGO---webapp/public`).
- You can create subfolders inside `public` (e.g., `public/dogs`, `public/events`).
- To display an image, use the `/` path relative to `public`.

### Example

If you add an image at `public/dogs/buddy.jpg`, you can display it in your code like this:

```jsx
<Image src="/dogs/buddy.jpg" alt="Buddy the dog" width={400} height={300} />
```

- The `public` folder is served at the root URL, so `/dogs/buddy.jpg` is accessible in the browser.
- You do **not** need to import images from `public`—just use the path as shown above.
