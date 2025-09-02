<template>
  <div class="kol_home fS12">
    <!-- 收藏功能 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item"
        >
          <div slot="searchHeader">
            <el-date-picker
              v-model="listQuery.beginDate"
              value-format="yyyy-MM-dd"
              type="date"
              style="width: 150px"
              class="filter-item wth100"
              placeholder="推广发布日期起"
            />

            <el-date-picker
              v-model="listQuery.endDate"
              value-format="yyyy-MM-dd"
              type="date"
              style="width: 150px"
              class="filter-item wth100"
              placeholder="推广发布日期止"
            />
            <el-select
              v-model="listQuery.brandCodes"
              class="filter-item"
              clearable
              multiple
              style="width: 150px"
              placeholder="品牌"
              @change="brandHandle"
            >
              <el-option
                v-for="item in codeBrandList"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.productIds"
              class="filter-item"
              multiple
              clearable
              filterable
              style="width: 250px"
              placeholder="推广商品"
            >
              <el-option
                v-for="item in shopList"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.statusList"
              clearable
              multiple
              collapse-tags
              filterable
              placeholder="单据状态"
              class="wth200 filter-item"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_work_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.orderStatusList"
              clearable
              multiple
              collapse-tags
              filterable
              placeholder="推广状态"
              class="wth200 filter-item"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_work_order_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.platformCodes"
              multiple
              collapse-tags
              clearable
              filterable
              placeholder="平台"
              class="wth200 filter-item"
            >
              <el-option
                v-for="item in baseInfo.cele_plateform_code"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-button
              icon="el-icon-search"
              class="filter-item"
              type="primary"
              @click="searcHandle"
            />
          </div>
        </AdvancedSearch>
      </div>
      <!-- 图标内容 -->
      <el-row>
        <el-col :span="8">
          <div class="hgt200 border pd10">
            <div class="htitle">收藏功能</div>
            <div class="flex fw oHodden hgt140">
              <div
                class="minW100 hgt70 text-center"
                v-for="(item, index) in collectList"
                :key="index"
              >
                <img
                  src="../../../assets/collect.png"
                  class="wth41 hgt34"
                  alt="Logo"
                /><br />
                <div class="linkcolor mgT5 pointer">
                  <router-link :to="item.path"> {{ item.title }}</router-link>
                </div>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="hgt200 borderR borderB borderT pd10">
            <div class="htitle">任务进度</div>
            <div class="flex_inherit_center">
              <div class="flex_start_center">
                <div class="pr">
                  <el-progress
                    type="circle"
                    :percentage="percentage(formData.publishedAmountRate)"
                    :width="130"
                    :show-text="false"
                  ></el-progress>
                  <div class="pa circle_kol">
                    <span class="fS20 block"
                      >{{ getPercentageProcessing(formData.publishedAmountRate ) }}</span
                    >
                    <span class="color7f lh20">花费进度</span>
                  </div>
                </div>

                <div class="flex_column_start mgL20">
                  <div class="mgB20">
                    <span class="color7f block">已完成</span>
                    <span class="lh20 bold">{{
                      getAmountProcessing(formData.publishedAmount, 2, "w")
                    }}</span>
                  </div>
                  <div>
                    <span class="color7f block">计划目标</span>
                    <span class="lh20 bold">{{
                      getAmountProcessing(formData.expectedAmount, 2, "w")
                    }}</span>
                  </div>
                </div>
              </div>
              <div class="flex_start_center">
                <div class="pr">
                  <el-progress
                    type="circle"
                    :percentage="percentage(formData.publishedCountRate)"
                    :width="130"
                    status="success"
                    :show-text="false"
                  ></el-progress>
                  <div class="pa circle_kol">
                    <span class="fS20 block"
                      >{{ getPercentageProcessing(formData.publishedCountRate ) }}</span
                    >
                    <span class="color7f lh20">数据进度</span>
                  </div>
                </div>
                <div class="flex_column_start mgL20">
                  <div class="mgB20">
                    <span class="color7f block">已完成</span>
                    <span class="lh20 bold">{{ formData.publishedCount }}</span>
                  </div>
                  <div>
                    <span class="color7f block">计划目标</span>
                    <span class="lh20 bold">{{ formData.expectedCount }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="hgt200 borderR borderB borderT pd10">
            <div class="htitle">待办任务</div>
            <div class="flex">
              <!-- 左侧 -->
              <div class="flex_column_start">
                <div
                  v-for="(item, index) in leftData"
                  :key="index"
                  class="flex_start_center mgB30 mgL15"
                >
                  <i :class="item.icon"></i>
                  <div class="mgL5" @click="routerLink(item.label)">
                    <span class="color7f block pointer hgt20">{{ item.label }}</span>
                    <span class=" bluepro pointer hgt20">{{ item.value }}</span>
                  </div>
                </div>
              </div>
              <!-- 右侧 -->
              <div class="flex_column_start mgL30">
                <div
                  class="flex_start_center mgB30 mgL15"
                  v-for="(item, index) in rightData"
                  :key="index"
                >
                  <i :class="item.icon"></i>
                  <div class="mgL5" @click="routerLink(item.label)">
                    <span class="color7f block pointer hgt20">{{ item.label }}</span>
                    <span class="bluepro pointer hgt20">
                      <span v-if="item.label === '待发布金额'">{{
                        getAmountProcessing(item.value, 2, "w")
                      }}</span>
                      <span v-else>{{ item.value }}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="hgt380 borderR borderB borderL pdL10 pdT10">
            <div class="htitle">达人类型金额分布</div>
            <div
              v-loading="loading"
              class="echart-style wth550"
              v-if="formData.celebProjectDateInfos &&formData.celebProjectDateInfos.length > 0  && !loading"
            >
              <div
                v-for="(item, index) in formData.celebProjectLevelInfos"
                class="wth250 flexS mgB20"
              >
                <PieSimple
                  v-if="item.celebProjectWorkLevelDtos.length > 0"
                  ref="pieSimple"
                  :list="item.celebProjectWorkLevelDtos"
                  :index="index"
                  radius="75%"
                  :isShowTitle="false"
                  :height="280"
                  position="inside"
                />
                <div
                  v-if="item.celebProjectWorkLevelDtos.length > 0"
                  class="text-center mgT10"
                >
                  {{ item.platformName }}
                </div>
              </div>
            </div>
            <el-empty v-else description="暂无数据"></el-empty>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="hgt380 borderR borderB pdL10 pdT10">
            <div class="htitle">达人量级平台分布</div>
            <div
              class=" flex mgT-50 scroll scroll_x pb-10"
              v-if="formData.celebProjectDateInfos &&formData.celebProjectDateInfos.length > 0 && !loading">
              <div
                v-for="(item, index) in formData.celebProjectContentLableInfos"
                 class="wth250 flexS mgT10 mgB10"
              >
                <BarSimple
                  v-if="item.xdata.length > 0"
                  ref="barSimple"
                  :item="item"
                  :index="index"
                  :isShowTitle="false"
                  :height="330"
                  bottom="5%"
                />
                <div class="text-center">{{ item.platformName }}</div>
              </div>
            </div>
            <el-empty v-else description="暂无数据"></el-empty>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="hgt380 borderR borderB pdT10 pdL10">
            <el-row :gutter="20">
              <el-col :span="16">
                <div class="htitle">团队成员预算完成进度</div>
              </el-col>
              <el-col :span="4" :class="{ isnoClick: activeKey === 'num' }">
                <el-button type="text" @click="sortBy('num')">数量</el-button>
              </el-col>
              <el-col :span="4" :class="{ isnoClick: activeKey === 'cost' }">
                <el-button type="text" @click="sortBy('cost')">金额</el-button>
              </el-col>
            </el-row>
            <div v-if="sortedList.length > 0  && !loading" class=" hgt330 oHodden scroll scroll_y scroll_x_h">
              <el-row
                v-for="(item, index) in sortedList"
                :key="index"
                style="margin-bottom: 20px"
                :gutter="20"
              >
                <el-col :span="4">
                  {{ item.userName }}
                </el-col>
                <!-- 条件渲染：根据 activeKey 只展示一个进度条 -->
                <el-col :span="12">
                  <el-progress
                    v-if="activeKey === 'num'"
                    :text-inside="true"
                    :stroke-width="15"
                    :percentage="percentage(item.expectedCountRate)"
                    status="success"
                  ></el-progress>
                  <el-progress
                    v-if="activeKey === 'cost'"
                    :text-inside="true"
                    :stroke-width="15"
                    :percentage="percentage(item.expectedAmountRate)"
                    status="success"
                  ></el-progress>
                </el-col>
                <el-col :span="activeKey === 'num' ? 2 : 6">
                  <div v-if="activeKey === 'num'" class="flex_end_end">
                    <div>{{ item.expectedCount }}</div>/
                    <div>{{ item.totalCount }}</div>
                  </div>
                  <div v-if="activeKey === 'cost'" class="flex_end_end">
                    <div>{{ item.expectedAmount }}</div>/{{ item.totalAmount }}
                  </div>
                </el-col>
              </el-row>
            </div>
            <el-empty v-else description="暂无数据"></el-empty>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import PieSimple from "@/views/kolPurchase/PromotionPlanApplicantDetails/components/echartCom/PieSimple.vue";
import BarSimple from "@/views/kolPurchase/PromotionPlanApplicantDetails/components/echartCom/BarSimple.vue";
import AdvancedSearch from "@/components/AdvancedSearch";
import { GetMyFavorites } from "@/api/common";
// 公共方法
import { getNameByValue, getAmountProcessing,getPercentageProcessing } from "@/utils/index";
import commonMixin from "@/utils/mixins/commonMixin.js";
import {
  GetProductsByWdtBrandIds,
  GetPromoteWorkDashBoardInfo,
  GetCoreBrands,
} from "@/api/kolPurchase/WorkDashboard";
export default {
  components: {
    PieSimple,
    BarSimple,
    AdvancedSearch,
  },
  mixins: [commonMixin],
  data() {
    return {
      listQuery: {
        beginDate: "",
        endDate: "",
        brandCodes: [],
        productIds: [],
        statusList: ['31','67','70'],
        orderStatusList: [],
        platformCodes: [],
      },
      baseInfo: {},
      formData: {},

      // 左侧待发布数据
      leftData: [
        {
          icon: "el-icon-warning fS40 green",
          label: "待发布数",
          value: "",
        },
        {
          icon: "el-icon-warning fS40 orangeColor",
          label: "24h内临近发布",
          value: "",
        },
      ],
      // 右侧发布数据
      rightData: [
        {
          icon: "el-icon-warning fS40 green",
          label: "待发布金额",
          value: "",
        },
        {
          icon: "el-icon-warning fS40 colord9",
          label: "超时发布数",
          value: "",
        },
      ],
      activeKey: "num", // 初始状态为显示“数量”的进度条
      collectList: [],
      codeBrandList: [],
      shopList: [],
      loading: false,
    };
  },
  computed: {
    sortedList() {
      if (!this.formData.celebPromoteWorkUserInfos) return [];
      return this.formData.celebPromoteWorkUserInfos.slice().sort((a, b) => {
        let aValue = 0,
          bValue = 0;

        if (this.activeKey === "num") {
          aValue = a.expectedCountRate;
          bValue = b.expectedCountRate;
        } else if (this.activeKey === "cost") {
          aValue = a.expectedAmountRate;
          bValue = b.expectedAmountRate;
        }
        return bValue - aValue;
      });
    },

    // 计算进度条百分比：大于1显示100%，小于0显示0%，否则显示百分比
    percentage() {
      return (value) => {
        if (!value || value < 0) return 0;
        if (value > 1) return 100;
       
        return +(value * 100).toFixed(1);
      };
    },
  },
  created() {
    this.GetCollect();
    this.getInfo();
  },
  methods: {
    getAmountProcessing,
    getPercentageProcessing,

    // 获取基础信息
    async getInfo() {
      GetCoreBrands().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.codeBrandList = response.data.res_content;
          // 如果只有一个品牌，自动选中
          if (this.codeBrandList.length === 1) {
            this.listQuery.brandCodes = [this.codeBrandList[0].value];
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });

      this.baseInfo =
        (await this.fetchBaseInfo(
          "cele_plateform_code,celeb_promote_work_order_status,celeb_promote_work_status,platform_level"
        )) || {}; // 使用混入方法并处理返回结果
      
      // 推广状态初始化默认除带结算确认 value === 10 外全部选中
      this.listQuery.orderStatusList = this.baseInfo.celeb_promote_work_order_status.filter(
        (item) => +item.value !== 10
      ).map((item) => item.value);

      // 平台初始化默认全部选中
      this.listQuery.platformCodes = this.baseInfo.cele_plateform_code.map(
        (item) => item.value
      );
      this.timeHandle();
    },

    // 时间处理
    timeHandle() {
      // beginDate:当前月第一天  endDate：当前月最后一天
      const date = new Date();
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const beginDate = `${year}-${month}-01`;
      const endDate = `${year}-${month}-${new Date(year, month, 0).getDate()}`;
      this.listQuery.beginDate = beginDate;
      this.listQuery.endDate = endDate;
      this.searcHandle();
    },

    // 品牌带出商品
    brandHandle(val) {
      GetProductsByWdtBrandIds({ brandCodes: val }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    searcHandle() {
      this.loading = true;
      const params = {
        ...this.listQuery,
      };
      GetPromoteWorkDashBoardInfo(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.formData = response.data.res_content;
          // 处理代办任务
          this.leftData[0].value = this.formData.waitPublishCount;
          this.leftData[1].value = this.formData.approachReleaseCount;
          this.rightData[0].value = this.formData.waitPublishAmount;
          this.rightData[1].value = this.formData.overtimePublishCount;
          this.celebProjectContentLableInfosHandle(
            this.formData.celebProjectDateInfos
          );
          this.celebProjectLevelInfosHandle(
            this.formData.celebProjectDateInfos
          );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      }).finally(() => {
        this.loading = false;
      });
    },

    sortBy(key) {
      this.activeKey = key; // 点击切换 activeKey，控制显示哪种进度条
    },

    GetCollect() {
      GetMyFavorites({ system_id: "2" }).then((response) => {
        if (response.data.res_status_code === "0") {
          // 过滤掉path中不包含/media/或者/kolPurchase/
          if (response.data.res_content.length === 0) return;
          response.data.res_content = response.data.res_content.filter(
            (item) => {
              const arr = [
                "/kolPurchase/",
                "/internetCelebrityBlackList",
                "/internetCelebrityPlatform",
                "/internetCelebrityLibrary",
                "/internetCelebrityLabel",
                "/promotionGoodsList",
              ];

              // 检查 item.path 是否包含 arr 数组中的任意一个元素
              return (
                item.path &&
                arr.some((substring) => item.path.includes(substring))
              );
            }
          );
          this.collectList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    // 获取平台名称
    getPlatformName(platformCode) {
      return (
        this.baseInfo.cele_plateform_code &&
        getNameByValue(
          this.baseInfo.cele_plateform_code,
          platformCode,
          "value",
          "name"
        )
      );
    },

    // 处理各平台达人类型占比数据
    celebProjectContentLableInfosHandle(celebProjectContentLableInfos) {
      // 初始化结果数组
      let result = [];

      // 处理数据
      celebProjectContentLableInfos.forEach((platform) => {
        // 提取 xdata 和 constList
        const xdata = [];
        const constList = [];

        platform.platformName = this.getPlatformName(platform.platformCode);
        platform.celebProjectWorkLevelDtos.forEach((dto) => {
          xdata.push(dto.level);
          constList.push(dto.expectedCount);
        });

        // 将处理结果推入 result 数组
        result.push({
          platformName: platform.platformName,
          xdata: xdata,
          constList: constList,
        });
      });
      this.$set(this.formData, "celebProjectContentLableInfos", result);
    },

    // 处理平台预计发布及量级情况数据
    celebProjectLevelInfosHandle(celebProjectLevelInfos) {
      // 初始化结果数组
      const obj = this.baseInfo.platform_level && this.baseInfo.platform_level.reduce((acc, cur) => {
        acc[cur.value] = cur.style_label;
        return acc;
      }, {});
      celebProjectLevelInfos.forEach((platform) => {
        platform.platformName = this.getPlatformName(platform.platformCode);
        // 过滤掉 expectedAmount 为 0 的数据
        platform.celebProjectWorkLevelDtos =
          platform.celebProjectWorkLevelDtos.filter(
            (item) => item.expectedAmount > 0
          );
        platform.celebProjectWorkLevelDtos =
          platform.celebProjectWorkLevelDtos.map((item) => {
            return {
              ...item,
              value: item.expectedAmount,
              name: item.level,
              itemStyle: { color: obj[item.level] || "#d3d3d3" },
            };
          });
      });
      this.$set(
        this.formData,
        "celebProjectLevelInfos",
        celebProjectLevelInfos
      );
    },

    // 跳转到推广执行明细列表了
    routerLink(name) {
      const order_status =  this.listQuery.orderStatusList.join(",");
      this.$router.push({
        path: "PromotionDetailsList",
        query: {
          t: +new Date(),
          order_status,
          endDate: this.listQuery.endDate,
          beginDate: this.listQuery.beginDate,
          brandCodes: this.listQuery.brandCodes.join(","),
          name,
        },
      });
    },
  },
};
</script>

<style lang='scss' scoped>
.htitle {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
}
.circle_kol {
  top: 28%;
  line-height: 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 130px;
}
.isnoClick {
  /deep/.el-button--text {
    color: #5273c5;
    font-weight: bold;
  }
}
.echart-style {
  display: flex;
  justify-content: flex-start;
  overflow: hidden;
  overflow: scroll;
  overflow-x: auto;
}
.flexS {
  flex-shrink: 0;
}
</style>
