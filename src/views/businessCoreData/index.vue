<template>
  <!-- 业务核心数据  -->
  <div>
    <div
      v-loading="loading"
      v-if="
        (tabList.length && tabList.length > 1) ||
        (searchtools && searchtools.length > 1)
      "
      class="tab-container"
    >
      <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane
          v-for="item in tabList"
          :key="item.tabName"
          :label="item.tabName"
          :name="`${item.tabName}`"
        />
      </el-tabs>
      <div v-if="activeName === tabList[+tabIndex]['tabName']">
        <div v-loading="searchLoading" class="data-container">
          <div ref="search" class="search-container">
            <keep-alive>
              <CustomSearch
                :ref="'CustomSearch' + tabIndex"
                :activeName="activeName"
                :key="tabList[+tabIndex]['tabName']"
                :init-list="initList"
                :query-type="0"
                :list-loading="listLoading"
                :isCombination="true"
                :isJudge="isJudge"
                @refresh="handleSearch"
                @getListQuery="getListQuery"
                @getParamsList="getParamsList"
              />
            </keep-alive>
          </div>
          <div :style="{ top: top }" class="table-container">
            <div v-for="o in searchtools" :key="o.id">
              <keep-alive>
                <ReportForm
                  ref="ReportForm"
                  :is-sum-page="1"
                  :key="o.id"
                  :report-obj="o"
                  :tab-id="tabList[+tabIndex].tab_id"
                  :list-query="listQuery"
                  :param_list="param_list"
                />
              </keep-alive>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 只有一个分组且分组下只有一个报表 -->
    <div
      v-if="
        tabList.length &&
        tabList.length == 1 &&
        searchtools &&
        searchtools.length == 1
      "
      class="app-container"
    >
      <GeneralQueryTable
        v-if="!isOnlyChart"
        :init-list="initList"
        :query-type="2"
        :show-export="true"
      />
      <GeneralQueryChart
        v-else
        :is-sum-page="1"
        :init-list="initList"
        :active-name="activeName"
        type="chart"
      />
    </div>
  </div>
</template>

<script>
import CustomSearch from "../toolBox/components/CustomSearch";
import CommonTable from "@/components/CommonTable";
import { GetPageListInfoByRouter } from "@/api/businessCoreData";
import { amountFormat, addClac, number_format } from "@/utils/index";
import ReportForm from "./components/reportForm";
import GeneralQueryTable from "../toolBox/components/GeneralQueryTable";
import GeneralQueryChart from "../toolBox/components/GeneralQueryChart";
export default {
  name: "BusinessCoreData",
  components: {
    CustomSearch,
    CommonTable,
    ReportForm,
    GeneralQueryTable,
    GeneralQueryChart,
  },

  data() {
    return {
      activeName: "",
      tabList: [],
      initList: {},
      searchLoading: false,
      listLoading: false,
      listQuery: {}, // 搜索条件
      top: "50px",
      searchtools: [],
      search_id: null,
      loading: false,
      tabIndex: null,
      isOnlyChart: false,
      isJudge:true,
      correspondingIndex:null,
      param_list:[],
      height:1
    };
  },
  computed: {},
  async created() {
    this.loading = true;
    const res = await this.getTabList(null);
    if (res) {
      if (res.data.res_content.tab_id) {
        this.tabIndex = this.tabList.findIndex(
          (item) => item.tab_id === res.data.res_content.tab_id
        );
        this.correspondingIndex = this.tabIndex
        this.isJudge = true
      }
      if (this.tabList && this.tabList.length > 0 && this.tabList[0]){
        this.activeName = `${this.tabList[this.tabIndex].tabName}`;
        const totalHeight = this.initList & this.initList.param_list & this.initList.param_list.length
        if (totalHeight) {
          this.height = Math.round(totalHeight / 7)* 40
        }
       
      }

      this.$nextTick(() => {
        this.top =
          this.$refs.search && this.$refs.search.offsetHeight + this.height + "px";
      });
    }
  },
  mounted() {},
  methods: {
    amountFormat,
    addClac,
    number_format,
    async handleClick(tab, event) {
      this.searchtools = [];
      this.tabIndex = +tab.index;
      this.isJudge =  this.correspondingIndex === this.tabIndex
      const res = await this.getTabList(tab.label);
      if (res) {
        this.activeName = tab.name;
        this.top =
          this.$refs.search && this.$refs.search.offsetHeight + 1 + "px";
      }
    },
    getTabList(tabName) {
      return new Promise((resolve) => {
        this.searchLoading = true;
        GetPageListInfoByRouter({
          router: this.$route.path,
          tab_name: tabName,
          private_id: this.$route.query.private_id,
        }).then((response) => {
          this.searchLoading = false;
          this.loading = false;
          if (+response.data.res_status_code === 0) {
            const { res_content: resContent } = response.data;
            const {
              tool_params,
              searchtools = [],
              tab_list: tabList = [],
            } = resContent;
            let initList = {};

            if (searchtools.length > 0) {
              initList = { ...searchtools[0] };
              if (searchtools.length > 1) {
                searchtools.forEach((s) => {
                  this.$set(initList, "id", s.id);
                });
              } else {
                const { viewchart_list } = searchtools[0];
                this.isOnlyChart = viewchart_list.some(
                  (item) => item.main_view > 0
                );
              }
            }
            this.$set(initList, "stop_status", 0);
            this.$set(initList, "param_list", tool_params);
            this.searchtools = searchtools;
            this.tabList = tabList;
            this.initList = initList;
            tabList.length > 0 &&
              this.$set(
                this.initList,
                "tips",
                this.tabList[+this.tabIndex].tips
              );
            resolve(response);
          } else {
            this.$message.error(response.data.res_message);
          }
        });
      });
    },
    handleSearch(queryData) {
      this.listQuery = Object.assign({}, queryData);
      delete this.listQuery.click;
        this.$nextTick(() => {
        this.$refs.ReportForm &&
          this.$refs.ReportForm.forEach((r) => {
            r.renderPage(queryData.click);
          });
      });
    
    },
    getListQuery(query) {
      this.listQuery = Object.assign({}, query);
    },
    getParamsList(data){
      this.param_list = data
    }
  },
};
</script>

<style lang="scss" scoped>
/deep/ .tab-container {
  position: absolute;
  top: 20px;
  right: 20px;
  left: 20px;
  bottom: 20px;
  min-height: 800px;
}
/deep/ .el-tabs__content {
  position: static;
}
.data-container {
  border-radius: 4px;
  border: 1px solid #ebeef5;
  background-color: #fff;
  overflow: hidden;
  color: #303133;
  transition: 0.3s;
  position: absolute;
  top: 55px;
  left: 0;
  right: 0;
  bottom: 0;
}
.search-container {
  padding: 10px;
  padding-bottom: 0px;
}
.table-container {
  margin-top: -10px;
  border-top: 1px solid #ebeef5;
  padding: 10px;
  width: 100%;
  overflow: hidden;
  overflow-y: auto;
  position: absolute;
  top: 0;
  bottom: 0;
}
.display-n {
  /deep/ .el-table__footer-wrapper {
    display: none;
  }
}
</style>
