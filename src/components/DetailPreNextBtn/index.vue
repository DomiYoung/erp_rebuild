<!--
 * @Author: etong
 * @Date: 2021-05-26 15:15:50
 * @LastEditTime: 2021-06-25 16:13:17
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\DetailPreNextBtn\index.vue
 * Think first, Program later
-->
<script>
import { debounce, deepClone } from '@/utils/index.js'
import { mapGetters, mapMutations } from 'vuex'

export default {
  name: 'DetailPreNextBtn',
  props: {
    btnPrev: {
      type: [Boolean, Number]
    },
    btnNext: {
      type: [Boolean, Number]
    },
    // 不能执行上下页切换操作 如有loading  有审批弹框等
    cannotTabChange: {
      type: [Boolean],
      default: false
    },
    // 是否是详情页 目前场景是只在详情页使用
    isDetailPage: {
      type: [Boolean, Number],
      default: true
    }
  },
  data() {
    return {
      // 当前实例对象 event事件对象
      $keyDownevent: Object.create(null),
      // 当前实例对象
      vm: Object.create(null)
    }
  },
  watch: {
    $route(newVal, oldVal) {
      if (newVal) {
        const { path } = newVal
        this.$currentRoutePath = ''
        this.$currentRoutePath = path
      }
    }
  },

  created() {
    document.addEventListener('keydown', (e) => this.debounceOperation(e))
    this.$once('hook:beforeDestroy', () => {
      document.removeEventListener('keydown', (e) => this.debounceOperation(e))
    })
  },
  mounted() {
    this.setRouteVmQuene({
      code: this.$currentRoutePath,
      _vm: this
    })
  },
  render: function(h) {
    const _this = this
    return h(
      'el-button-group',
      {
        style: {
          marginLeft: '12px'
        }
      },
      [
        h('el-button', {
          on: {
            click: _this.handleArrowUp
          },
          attrs: {
            size: 'mini',
            disabled: !(_this.btnPrev > 0)
          },
          'class': {
            'special-mini-button': true,
            'coloraaa': _this.btnPrev,
            'colorda': !_this.btnPrev
          }
        },
        [
          h('el-tooltip',
            {
              'class': {
                item: true
              },
              attrs: {
                effect: 'dark',
                content: _this.btnPrev > 0 ? '[快捷键 ←] 上一个' : '没有了',
                placement: 'top-start'
              }
            },
            [
              h('i', {
                'class': {
                  'el-icon-arrow-left': true,
                  'fz-ll': true,
                  'coloraaa': _this.btnPrev,
                  'colorda': !_this.btnPrev
                }
              }, [])
            ]
          )
        ]
        ),
        h('el-button',
          {
            on: {
              click: _this.handleArrowDown
            },
            attrs: {
              size: 'mini',
              disabled: !(_this.btnNext > 0)
            },
            'class': {
              'special-mini-button': true,
              'coloraaa': _this.btnNext,
              'colorda': !_this.btnNext
            }
          },
          [
            h('el-tooltip',
              {
                'class': {
                  item: true
                },
                attrs: {
                  effect: 'dark',
                  content: _this.btnNext > 0 ? '下一个 [快捷键→]' : '没有了',
                  placement: 'top-start'
                }
              },
              [
                h('i', {
                  'class': {
                    'el-icon-arrow-right': true,
                    'fz-ll': true,
                    'coloraaa': _this.btnNext,
                    'colorda': !_this.btnNext
                  }
                }, [])
              ]
            )
          ]
        )
      ],
    )
  },
  computed: {
    ...mapGetters([
      {
        'vmRouteQuene': function() {
          return ('vmRouteQuene' in this.$store.getters) && this.$store.getters['vmRouteQuene']
        }
      }
    ])
  },
  methods: {
    ...mapMutations({
      setRouteVmQuene: 'SET_ROUTE_VM_QUENE'
    }),
    debounceOperation($event) {
      this.$keyDownevent = $event
      this.quickTabChange.bind(this)()
    },
    /**
         * @description: 快速切换上下条
         * @param {*}
         * @return {*}
         */
    quickTabChange: debounce(function($event) {
      if (this.$currentRoutePath === this.$route.path && this.isDetailPage) {
        if (this.cannotTabChange) return
        const key = this.$keyDownevent.keyCode
        const vmArr = this.vmRouteQuene && this.vmRouteQuene.filter(item => {
          return item.code === this.$currentRoutePath
        })
        const vmObj = this.vmRouteQuene && vmArr && vmArr[0] || {}
        this.vm = vmObj['_vm'] || {}
        if (+key === 37) {
          // 左键
          this.handleArrowUp()
        } else if (+key === 39) {
          // 右键
          this.handleArrowDown()
        }
      }
    }, 300),
    /**
         * @description: 上一页
         * @param {*}
         * @return {*}
         */
    handleArrowUp() {
      const _vm = Object.keys(this.vm).length > 0 ? this.vm : this
      _vm.$emit('handleArrowUp')
    },
    /**
         * @description: 下一页
         * @param {*}
         * @return {*}
         */
    handleArrowDown() {
      const _vm = Object.keys(this.vm).length > 0 ? this.vm : this
      _vm.$emit('handleArrowDown')
    }
  },
  destroyed() {
    this.$vmQuene = []
  }
}
</script>
<style lang='scss' scoped>

</style>
