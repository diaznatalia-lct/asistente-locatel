<template>
  <div class="vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="card p-5 shadow" style="width: 400px;">
      <h2 class="mb-4 text-center">Asistente Virtual🧠</h2>
      <p class="text-center">
        Presiona aqui.
      </p>

      <button
  class="btn btn-success w-100 mt-3"
  @click="irACategoria"
>
  Comenzar
</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()

const irACategoria = () => router.push('/categoria')
</script>
<style scoped>
.card {
  border-radius: 16px;
}
</style>
