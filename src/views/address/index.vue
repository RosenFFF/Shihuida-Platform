<template>
  <div class="address-page">
    <!-- 顶部导航 -->
    <van-nav-bar title="管理收货地址" left-arrow fixed placeholder @click-left="$router.back()" />

    <!-- 地址列表 -->
    <div class="address-list" v-if="store.addresses.length > 0">
      <div
        v-for="addr in store.addresses"
        :key="addr.id"
        class="address-card"
        :class="{ 'address-card--default': addr.isDefault }"
        @click="selectAndBack(addr)"
      >
        <div class="addr-top">
          <span class="addr-name">{{ addr.name }}</span>
          <span class="addr-phone">{{ addr.phone }}</span>
          <van-tag v-if="addr.isDefault" type="warning" size="small">默认</van-tag>
        </div>
        <div class="addr-detail">{{ addr.address }}</div>
        <div class="addr-actions">
          <span v-if="!addr.isDefault" @click.stop="store.setDefaultAddress(addr.id)">
            设为默认
          </span>
          <van-icon name="edit" @click.stop="openEditor(addr)" />
          <van-icon name="delete-o" @click.stop="confirmDelete(addr.id)" />
        </div>
      </div>
    </div>

    <van-empty v-else description="暂无地址，快去添加吧" />

    <!-- 新增地址按钮 -->
    <div class="add-btn-wrap">
      <van-button type="warning" block round @click="openEditor()">
        新增收货地址
      </van-button>
    </div>

    <!-- 新增/编辑 弹层 -->
    <van-popup v-model:show="showEditor" position="bottom" round :style="{ maxHeight: '80%' }">
      <div class="editor">
        <div class="editor-title">{{ editingId ? '编辑地址' : '新增地址' }}</div>
        <van-field v-model="form.name" label="收货人" placeholder="请输入姓名" />
        <van-field v-model="form.phone" label="手机号" placeholder="请输入手机号" type="tel" />
        <van-field v-model="form.address" label="收货地址" placeholder="请输入详细地址" rows="2" type="textarea" />
        <div class="editor-check">
          <van-checkbox v-model="form.isDefault">设为默认地址</van-checkbox>
        </div>
        <div class="editor-btns">
          <van-button round block @click="showEditor = false">取消</van-button>
          <van-button type="warning" round block @click="saveAddress">保存</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script>
export default {
  name: "AddressPage",
};
</script>
<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { showDialog, showToast } from "vant";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const router = useRouter();
const showEditor = ref(false);
const editingId = ref(null);

const form = reactive({
  name: "",
  phone: "",
  address: "",
  isDefault: false,
});

function openEditor(addr) {
  if (addr) {
    editingId.value = addr.id;
    form.name = addr.name;
    form.phone = addr.phone;
    form.address = addr.address;
    form.isDefault = addr.isDefault;
  } else {
    editingId.value = null;
    form.name = "";
    form.phone = "";
    form.address = "";
    form.isDefault = false;
  }
  showEditor.value = true;
}

function saveAddress() {
  if (!form.name || !form.phone || !form.address) {
    showToast("请填写完整信息");
    return;
  }
  if (editingId.value) {
    const addr = store.addresses.find((a) => a.id === editingId.value);
    if (addr) {
      Object.assign(addr, { ...form });
      if (form.isDefault) store.setDefaultAddress(editingId.value);
    }
  } else {
    store.addAddress({ ...form });
  }
  showEditor.value = false;
  showToast(editingId.value ? "地址已更新" : "地址已添加");
}

function confirmDelete(id) {
  showDialog({ title: "提示", message: "确定删除该地址吗？" }).then(() => {
    store.deleteAddress(id);
    showToast("已删除");
  });
}

function selectAndBack(addr) {
  store.setDefaultAddress(addr.id);
  router.back();
}
</script>

<style lang="scss" scoped>
.address-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 1.6rem;
}

.address-list {
  padding: 0.32rem;
}

.address-card {
  background: #fff;
  border-radius: 0.2rem;
  padding: 0.36rem;
  margin-bottom: 0.28rem;
  cursor: pointer;

  &--default {
    border: 1px solid #ffc200;
    background: #fffdf5;
  }
}

.addr-top {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  margin-bottom: 0.2rem;
}

.addr-name {
  font-size: 0.38rem;
  font-weight: 600;
  color: #333;
}

.addr-phone {
  font-size: 0.3rem;
  color: #999;
}

.addr-detail {
  font-size: 0.32rem;
  color: #555;
  line-height: 1.5;
  margin-bottom: 0.24rem;
}

.addr-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.32rem;
  font-size: 0.28rem;
  color: #999;

  .van-icon {
    font-size: 0.44rem;
  }

  span {
    color: #ffc200;
  }
}

.add-btn-wrap {
  padding: 0.32rem;
  position: fixed;
  bottom: 1.3rem;
  left: 0;
  right: 0;
  background: #f5f5f5;
  padding-bottom: calc(0.32rem + env(safe-area-inset-bottom, 0));
}

/* ========== 编辑弹层 ========== */
.editor {
  padding: 0.4rem;
}

.editor-title {
  font-size: 0.4rem;
  font-weight: 700;
  margin-bottom: 0.32rem;
  text-align: center;
}

.editor-check {
  padding: 0.32rem 0.4rem;
}

.editor-btns {
  display: flex;
  gap: 0.32rem;
  padding-top: 0.24rem;
}
</style>
