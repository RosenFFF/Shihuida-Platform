<template>
  <div class="nav-list">
    <div v-for="(item, index) in listData" :key="index">
      <NavListItem :itemContent="item" />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import NavListItem from "./NavListItem.vue";
import { useHomeStore } from "@/stores/home";

const props = defineProps({
  tabIndex: {
    type: Number,
    required: true,
  },
});

const store = useHomeStore();
const listData = computed(() => store.centent_nav_list[props.tabIndex]?.data ?? []);
</script>
