<template>
    <div class="app-container">
        <scatterChart :width="'100%'" :heigth="'100%'" :dataList="list" />
    </div>
</template>
<script>
import { GetShopGoodsMap } from "@/api/cstore";
import scatterChart from "@/components/Charts/scatterChart";
export default {
  name: "productMap",
  components: { scatterChart },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return { list: [] };
  },

  created() {
    this.getList();
  },
  methods: {
    getList() {
      GetShopGoodsMap({ shop_no: "001" }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
</script>

<style scoped>
</style>
