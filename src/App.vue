<template>
  <div class="flex flex-col md:flex-row items-center justify-center min-h-screen gap-12 md:gap-20 px-6">
    <img
      src="@/assets/octave.png"
      class="w-[300px] md:w-[500px] h-auto"
      alt="Octave logo"
    />

    <h1 class="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-orange-600 to-amber-900 bg-clip-text text-transparent flex items-end gap-2 text-center md:text-left animate-pulse">
       Octave
      <span class="flex gap-1 text-orange-500">
        <span class="animate-pulse">.</span>
        <span class="animate-pulse [animation-delay:0.2s]">.</span>
        <span class="animate-pulse [animation-delay:0.4s]">.</span>
      </span>
    </h1>
  </div>
</template>