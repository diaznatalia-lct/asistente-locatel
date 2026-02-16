<template>
  <div style="padding: 40px;">
    <h1>Categoría funcionando ✅</h1>
  </div>
  <button
  class="btn btn-success w-100 mt-3"
  @click="volver"
>
  ← Volver
</button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const volver = () => {
  router.back()
}
</script>


