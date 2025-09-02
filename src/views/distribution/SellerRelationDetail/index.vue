<!--
 * @Descripttion:  
 * @Author: etong
 * @Date: 2021-01-13 16:38:11
 * @LastEditors: WangQi
 * @LastEditTime: 2021-01-21 11:21:09
-->
<template>
  <div>
    <el-row class="approvalTitle pd10">
      <span class="statusColor">{{ sellerInfo.status_name }}</span>
      <el-button v-waves class="filter-item ml_10" type="default" @click="closeCurrentPage('sellerRelationList')">返回</el-button>
      <el-button v-waves class="filter-item saveBtn ml_10" v-if="list.length>0" @click="handleBatchTransfer(multipleSelection)">批量转移</el-button>
    </el-row>
    <div class="pd0_10">
      <div class="sellerDetail pd10_0">
        <span>业务员：{{sellerInfo.sales_unit_name}}</span>
        <span>一级渠道：{{sellerInfo.one_level_channel}}</span>
        <span>二级渠道：{{sellerInfo.two_level_channel}}</span>
      </div>
      <div class="flex_start seller" style="width:100%;">
        <div class="tableContent">
          <div style="position: absolute;width:100%">
          <el-table class="tableStyle2" v-loading="listLoading" :key="0" ref="table" :height="height" :data="list"
            @selection-change="handleSelectionChange" border fit stripe highlight-current-row
            header-cell-class-name="headerstyle2">
            <el-table-column type="selection" width="50" align="center"></el-table-column>
            <el-table-column label='店铺名称' width="300" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.fx_shop_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label='客户网名' align="left">
              <template slot-scope="scope">
                <div class="flex_between_end">
                  <span class="nickName">{{scope.row.seller_nickname}}</span>
                  <el-link type="primary" @click="closeCurrentPage('sellerList')">关联网名</el-link>
                </div>
              </template>
            </el-table-column>
            <el-table-column label='操作' width="100" align="center">
              <template slot-scope="scope">
                <span @click="handleTransfer(scope.row)" class="cp">
                  <i class="el-icon-rank"></i><span> 转移 </span>
                </span>
              </template>
            </el-table-column>
          </el-table>
          <div class="sellerDetail pd10_0">
            <span>创建人：{{sellerInfo.create_user_name}}</span>
            <span>创建时间：{{sellerInfo.create_time_yyyymmdd}}</span>
            <span>更新人：{{sellerInfo.update_user_name}}</span>
            <span>更新时间：{{sellerInfo.update_time_yyyymmdd}}</span>
          </div>
        </div>
        </div> 
        <div class="ml_10 inline-block" style="width:35%">
          <Log :inDialog="false" showType="text" type="bcst_fxshop_saleman_config_tbl" :id="user_id" :height="height" />
        </div>
      </div>
    </div>
    <!-- 配置转移关系 -->
    <el-dialog title="配置转移关系" :visible.sync="dialogSellerVisible" :append-to-body="true" width="800px" :close-on-click-modal="false">
      <el-form ref="sellerDetail" :model="sellerDetail" :rules="rules" label-position="right" label-width="110px">
        <el-form-item label="店铺名称" prop="fx_shop_name">
          <el-input v-trim v-model="fx_shop_name" disabled placeholder="店铺" class="shopName"></el-input>
        </el-form-item>
        <el-form-item label="转移至业务员" prop="to_user_id">
          <el-select v-trim v-model="sellerDetail.to_user_id" clearable filterable placeholder="业务员" style="width:100%;">
            <el-option v-for="item in sellerList" :key="item.sales_unit_name + item.user_id"
              :label="item.sales_unit_name" :value="item.user_id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="转移日期" prop="active_time_from">
          <el-date-picker v-trim v-model="sellerDetail.active_time_from" clearable type="date" style="width:100%"
            format="yyyy-MM-dd" value-format='yyyy-MM-dd' placeholder="请选择日期" :picker-options="pickerOptions">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSellerVisible = false">取消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveSalesShop()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import "@/styles/brandTarget/index.scss";
import waves from "@/directive/waves";
import Api from "@/api/distributions/sellerRelationList";
import Log from "@/components/Log";
export default {
  name: "sellerRelationDetail",
  directives: { waves },
  components: { Log },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: true,
      list: [],
      user_id: undefined,
      sellerInfo: {},
      multipleSelection: [],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now(); //只能选未来天
        },
      },
      sellerList: [],
      remoteQuery: {
        page_size: 50,
        page_no: 1,
      },
      sellerDetail: {},
      fx_shop_name: "",
      rules: {
        to_user_id: [{ required: true, message: "请选择业务员", trigger: "change" }],
        active_time_from: [{ required: true, message: "请选择转移日期", trigger: "change" }],
      },
      dialogSellerVisible: false,
      saveLoading: false,
    };
  },
  created() {
    if (this.$route.query) {
      this.user_id = this.$route.query.user_id;
    }
    this.getList();
    this.getBcstSalemanList();
  },
  methods: {
    getBcstSalemanList(sales_unit_name) {
      let remoteQuery = Object.assign({}, this.remoteQuery);
      if (sales_unit_name) {
        remoteQuery.sales_unit_name = sales_unit_name;
      }
      Api.GetBcstSalemanList(remoteQuery).then((res) => {
        if (res.data.res_status_code == 0) {
          this.sellerList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    getList() {
      this.listLoading = true;
      Api.GetBcstSalemanConfigDeatilList({ user_id: this.user_id }).then(
        (res) => {
          this.listLoading = false;
          if (res.data.res_status_code == 0) {
            this.list = res.data.res_content.detail_view_list;
            this.sellerInfo = res.data.res_content.master_view;  
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
          }
        }
      );
    },
    //多选
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    //批量转移
    handleBatchTransfer(list) {
      let sellerDetail = { shop_list: [] };
      if (list && list.length > 0) {
        list.forEach((el) => {
          sellerDetail.shop_list.push({
            fx_shop_name: el.fx_shop_name,
            df_shop_no: el.df_shop_no,
          });
        });
        this.$set(this,"fx_shop_name",sellerDetail.shop_list.map((obj) => { return obj.fx_shop_name; }).join(",")); //全部店铺
        this.transferSeller(list[0], sellerDetail);
      }
    },
    //转移
    handleTransfer(row) {
      let sellerDetail = { shop_list: [] };
      sellerDetail.shop_list.push({
        fx_shop_name: row.fx_shop_name,
        df_shop_no: row.df_shop_no,
      });
      this.$set(this, "fx_shop_name", row.fx_shop_name);
      this.transferSeller(row, sellerDetail);
    },
    // 店铺赋值 过滤当前已关联业务员
    transferSeller(item, sellerDetail) {
      sellerDetail.from_user_id = this.user_id; //当前业务员id
      sellerDetail.active_time_from = undefined;
      this.sellerList = this.sellerList.filter((el) => {
        return el.user_id !== sellerDetail.from_user_id;
      });
      this.sellerDetail = Object.assign({}, sellerDetail);
      this.$nextTick(() => {
        this.dialogSellerVisible = true;
      });
    },
    // 店铺远程搜索
    remoteSeller(query) {
      if (query !== "") {
        this.getBcstSalemanList(query);
      } else {
        this.shopList = [];
      }
    },
    saveSalesShop() {
      this.$refs["sellerDetail"].validate((valid) => {
        if (valid) {
          this.saveLoading = true;
          Api.TransferBcstSalemanConfig(this.sellerDetail).then((res) => {
            this.saveLoading = false;
            if (res.data.res_status_code == 0) {
              this.dialogSellerVisible = false;
              this.$message({
                type: "success",
                message: "转移成功",
              });
              this.$refs.table.clearSelection();
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        }
      });
    },
    closeCurrentPage(backUrl) {
      this.$router.push({
        name: backUrl,
        query: {
          t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: backUrl,
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.sellerDetail {
  span {
    color: #7f7f7f;
    margin-right: 20px;
    display: inline-block;
    font-size: 13px;
    min-width: 200px;
    max-width: 300px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    vertical-align: bottom;
  }
}

/deep/.seller {
  .el-table--border th:first-child .cell,
  .el-table--border td:first-child .cell {
    padding: 0 5px;
  }
}
/deep/.shopName.is-disabled .el-input__inner {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.flex_start {
  display: flex;
  align-items: flex-start;
}
.tableContent{
  -webkit-box-flex: 1;
  flex: 1;
  position: relative;
}
</style>