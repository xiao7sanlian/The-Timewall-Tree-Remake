addLayer("R", {
    name: "Rebirth", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "R", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        gemPoints:n(0),
        shard:n(0),
        rPower:n(1),
        reb:n(0),
        total:n(0),
        best:n(0),
        resetTime:0,
        bestTime:n(1e300),
        rd1:n(0),
        rd2:n(0),
        rd3:n(0),
        rd4:n(0),
        rd5:n(0),
        rd6:n(0),
        rd7:n(0),
        rd8:n(0),
        gemassign:[n(0),n(0),n(0),n(0),n(0),n(0)],//T,I,Qa,E,CF,Li
    }},
    color: "#4adb13",
    requires: new Decimal(1), // Can be a function that takes requirement increases into account
    resource: "Rebirth Timewalls", // Name of prestige currency
    baseResource: "Eternity Points", // Name of resource prestige is based on
    baseAmount() {return player.E.points}, // Get the current amount of baseResource
    type: "costum", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        return exp
    },
    row: 6, // Row the layer is in on the tree (0 is the first row)
    prestigeButtonText(){a='Reset for '+format(tmp.R.getResetGain)+' Rebirth Timewalls, '+format(tmp.R.getResetGP)+' Gem Points and '+format(tmp.R.getResetShard)+' Rebirth Shard'
        if(tmp.R.getResetGain.lt(1)) a=a+'<br>You need 1.80e308 Eternity Points and E27-2 bought to reset'
        if(options.Chinese){a='重置以获得 '+format(tmp.R.getResetGain)+' 重生时间墙，'+format(tmp.R.getResetGP)+' 宝石点数与'+format(tmp.R.getResetShard)+' 重生碎片'
        if(tmp.R.getResetGain.lt(1)) a=a+'<br>你需要1.80e308永恒点数且购买E27-2以进行重置'}
        return a
     },
    getResetGain(){a=n(4).pow(player.E.points.max(1).log(2).div(32).sub(32)).times(n(10).pow(player.cf.points.max(1).log(10).div(100).sub(8)))

        a=a.floor()

        if(player.E.points.lt(n(2).pow(1024))||player.cf.points.lt('1e800'))a=n(0)
        return a
    },
    getResetGP(){b=player.E.points.pow(1/64).div(65536).max(1)
        c=player.E.etr.pow(1/3).div(100).max(1)
        d=player.li.points.div(1e11).pow(1/5).div(10).max(1)
        a=b.times(c).times(d)
        a=a.floor()
        return a
    },
    getResetShard(){a=n(1)
        return a
    },
    rebGain(){a=n(1)
        return a
    },
    branches: ['E','cf'],
    canReset(){return tmp.R.getResetGain.gte(1)&&hasUpgrade('E',272)},
    hotkeys: [
        {key: "r",
        description: "R: Rebirth",
        onPress(){if (canReset(this.layer)) doReset(this.layer)},
        unlocked() {return hasUpgrade('E',272)||hasAchievement('A',251)}},
    ],
    layerShown(){return hasUpgrade('E',272)||hasAchievement('A',251)},
    tabFormat: {
   "Gem": {
        content: [ "main-display","prestige-button","resource-display",
    ["display-text", () => tmp.R.rebTip],["display-text", () => tmp.R.gemTip],
    ["buyables",[2]],["display-text", () => tmp.R.gemTip2],'grid','clickables',
    ],
    },
    "Rebirth Dimensions": {
        content: [ "main-display","prestige-button","resource-display",["display-text", () => tmp.R.rebTip],
        ["display-text", () => tmp.R.rdTip],["buyables",[1]],
    ],
    unlocked(){return true},
    },
    "Rebirth Upgrades": {
        content: [ "main-display","prestige-button","resource-display",["display-text", () => tmp.R.rebTip],["upgrades",[11]],"achievements",
    ],
    unlocked(){return true},
    },
    "Automation Center": {
        content: [ "main-display","prestige-button","resource-display",["display-text", () => tmp.R.rebTip],["upgrades",[1,2,3,4]],
    ],
    unlocked(){return true},
    },
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > 5) {
            player.R.rPower = n(1)
            player.R.rd1 = getBuyableAmount('R',11)
            player.R.rd2 = getBuyableAmount('R',12)
            if(getClickableState('R',12)==1) player.R.gemassign=[n(0),n(0),n(0),n(0),n(0),n(0)]
       }
    },
    onPrestige(gain){
        if(player.R.reb.gte(1)&&n(player.R.resetTime).lt(player.R.bestTime)) player.R.bestTime = n(player.R.resetTime)
        player.R.gemPoints=player.R.gemPoints.add(tmp.R.getResetGP)
        player.R.shard=player.R.shard.add(tmp.R.getResetShard)
        player.R.reb = player.R.reb.add(tmp.R.rebGain)
    },
    update(diff){
        player.R.rd1 = player.R.rd1.max(getBuyableAmount('R',11))
        player.R.rd2 = player.R.rd2.max(getBuyableAmount('R',12))
        player.R.rd1 = player.R.rd1.add(buyableEffect('R',12).times(diff))
        player.R.rPower = player.R.rPower.add(buyableEffect('R',11).times(diff))
    },
    passiveGeneration(){
        mult = n(0)
        return mult
    },
    autoUpgrade() { return false},
    upgrades: {
        11: {
            title: "START",
            description() {a="Keep '2 Eternities' milestone after rebirth."
                if(options.Chinese) a='在重生后保留"2次永恒"的里程碑'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            onPurchase(){player.E.milestones.push(1)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        12: {
            title: "SPT",
            description() {a="Start every reset with 1e50 points and your points won't be less than 1e50."
                if(options.Chinese) a='每次重置后保留1e50点数，你的点数不会低于1e50'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        13: {
            title: "SIP",
            description() {a="Start every reset with 1e9 Infinity Points and your Infinity Points won't be less than 1e9."
                if(options.Chinese) a='每次重置后保留1e9无限点数，你的无限点数不会低于1e9'
                return a
            },
            tooltip(){a='CF upgrades that require 0 IPs to unlock will be unlocked automatically upon unlocking CF layer.'
                if(options.Chinese) a='需要在0无限点数的条件下解锁的CF升级将在解锁CF层级时自动解锁'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        14: {
            title: "SEP",
            description() {a="Start every reset with 10 Eternity Points and keep Timeshard Generator unlocked."
                if(options.Chinese) a='每次重置后保留10永恒点数并自动解锁时间碎片生成器'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            onPurchase(){player.E.etr=player.E.etr.max(10)
                player.E.milestones.push(1)
            },
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        21: {
            title: "EU1",
            description() {a="The first 3 Eternity Upgrades that cost EP no longer cost anything."
                if(options.Chinese) a='前3个花费永恒点数的永恒升级不再花费任何东西'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        22: {
            title: "EU2",
            description() {a="Divide the cost of the last 2 Eternity Upgrades that cost EP by 1e10."
                if(options.Chinese) a='最后2个花费永恒点数的永恒升级价格/1e10'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        23: {
            title: "ADB",
            description() {a="Unlock Dilation buyable autobuyers."
                if(options.Chinese) a='解锁膨胀可购买自动购买器'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        31: {
            title: "DU1",
            description() {a="The first row of Dilation Upgrades no longer cost anything."
                if(options.Chinese) a='第一行膨胀升级不再花费任何东西'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        32: {
            title: "DU2",
            description() {a="The second row of Dilation Upgrades no longer cost anything."
                if(options.Chinese) a='第二行膨胀升级不再花费任何东西'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        41: {
            title: "DNR",
            description() {a="The second Dilation buyable no longer resets your Dilation Points."
                if(options.Chinese) a='第二个膨胀可购买不再重置膨胀点数'
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford() {return checkAroundUpg(this.layer,this.id)},
            currencyLocation() {return player.R},
            currencyDisplayName: 'Rebirth Shard',
            currencyInternalName: 'shard',
        },
        111: {
            title: "Welcome to Rebirth",
            description() {a="Add 0.002 to the softcap exponent per Rebirth, up to 0.1."
                if(options.Chinese) a='每次重生使软上限指数+0.002，最多+0.1'
                return a
            },
            effect() {b=player.R.reb.times(0.002).min(0.1)
                return b
            },
            effectDisplay() { return '+'+format(upgradeEffect(this.layer, this.id))},
            tooltip() {a="Each Rebirth Upgrade can be bought only with the following achievement unlocked."
                if(options.Chinese) a="每个重生升级只能在解锁对应成就后购买"
                return a
            },
            cost: new Decimal(1),
            unlocked() {return true},
            canAfford(){return hasAchievement('R',11)},
        },
        112: {
            title: "Upgrade Discount",
            description() {a="The point and IP cost of Upgrade Points is square rooted."
                if(options.Chinese) a='用点数与无限点数购买升级点数时，价格变为原来的0.5次方'
                return a
            },
            cost: new Decimal(5),
            unlocked() {return true},
            canAfford(){return hasAchievement('R',12)},
        },
        113: {
            title: "Another Slot",
            description() {a="Gain another assignable Gem."
                if(options.Chinese) a='获得另一个可分配的宝石'
                return a
            },
            cost: new Decimal(5),
            unlocked() {return true},
            canAfford(){return hasAchievement('R',13)},
        },
        114: {
            title: "Start Pack",
            description() {a="Start with 100 Eternities (also worked in this Rebirth)."
                if(options.Chinese) a='每次重生后保留100永恒点数（也适用于本次重生）'
                return a
            },
            onPurchase(){player.E.etr=player.E.etr.max(100)},
            cost: new Decimal(5),
            unlocked() {return true},
            canAfford(){return hasAchievement('R',14)},
        },
    },
    achievements: {
        11: {
     name() {return "Welcome to Rebirth"},
     done() {return player.points.gte('e10002228')}, 
     unlocked(){return true},
     onComplete() {},
     tooltip() {a="Reach "+format(player.points)+" / e10,002,228 Point."
        if(options.Chinese) a='达到'+format(player.points)+' / e10,002,228点数'
        return a
     }, 
     textStyle: {'color': '#4bd123'},
        },
        12: {
     name() {return "Upgrade Discount"},
     allup(){return getBuyableAmount('E',21).add(getBuyableAmount('E',22)).add(getBuyableAmount('E',23))},
     done() {return this.allup().gte(2221)}, 
     unlocked(){return true},
     onComplete() {},
     tooltip() {a="Reach "+formatWhole(this.allup())+"/2,221 Bought Upgrade Points."
        if(options.Chinese) a="购买"+formatWhole(this.allup())+"/2,221升级点数"
        return a
     }, 
     textStyle: {'color': '#4bd123'},
        },
        13: {
     name() {return "Another Slot"},
     done() {return player.E.points.gte(n(2).pow(1024))&&player.R.gemassign[0].gte(3)}, 
     unlocked(){return true},
     onComplete() {},
     tooltip() {a="Reach "+format(player.E.points)+"/"+format(n(2).pow(1024))+" Eternity Points with at least 3 Timewall Gems assigned."
        if(options.Chinese) a="在至少分配3个时间墙宝石时达到"+format(player.E.points)+"/"+format(n(2).pow(1024))+"永恒点数"
        return a
     }, 
     textStyle: {'color': '#4bd123'},
        },
        14: {
     name() {return "Start Pack"},
     done() {return player.I.points.gte('1e400')&&player.E.etr.lt(1)}, 
     unlocked(){return true},
     onComplete() {},
     tooltip() {a="Reach "+format(player.I.points)+"/"+format('e400')+" Infinity Points in your first Eternity."
        if(options.Chinese) a="在第一次永恒中达到"+format(player.I.points)+"/"+format('e400')+"无限点数"
        return a
     }, 
     textStyle: {'color': '#4bd123'},
        },
    },
    clickables:{
        11: {
            title() {a="Restart this Rebirth"
                if(options.Chinese) a='重新开始本次重生'
                return a
            },
            display() {a="Tips: This is useful if you want to reset your gem assignments."
                if(options.Chinese) a='提示：如果你想要重置你的宝石分配，这很有用。'
                return a},
            unlocked(){return player.R.reb.gte(1)},
            canClick() {return true},
            onClick() {
            if (!confirm("Are you sure you want to restart this Rebirth?")) return
            doReset('R',true)
           },
        },
        12: {
            title() {a="Reset Gem assignments on Rebirth"
                if(options.Chinese) a='下次重生时重置宝石分配'
                return a
            },
            display() {a="Currently: "
                if(getClickableState(this.layer,this.id)==1) a=a+'Yes'
                if(getClickableState(this.layer,this.id)==0) a=a+'No'
                if(options.Chinese) {a="当前: "
                if(getClickableState(this.layer,this.id)==1) a=a+'是'
                if(getClickableState(this.layer,this.id)==0) a=a+'否'}
                return a},
            unlocked(){return player.R.reb.gte(1)},
            canClick() {return true},
            onClick() {
            setClickableState(this.layer,this.id,1-getClickableState(this.layer,this.id))
           },
        },
    },
    buyables: {
        11: {
            title(){text = '1st Rebirth Dimension'
                    if(options.Chinese) text='第一重生维度'
                text=text+'('+format(getBuyableAmount(this.layer, this.id))+')'
                return text
            },
            cost(x) { a= new Decimal(2).pow(x)
                    return a
            },
            mult() {a=n(2).pow(getBuyableAmount(this.layer,this.id)).times(tmp.R.allRDmult)
                return a
            },
            effect(x) {return player.R.rd1.times(this.mult())},
            display() {a= "Amount: "+format(player.R.rd1)+'<br>Mult: x'+format(this.mult())
            a=a+"<br>Cost: "+format(this.cost())+' Rebirth Points'
            if(options.Chinese) {a= "数量: "+format(player.R.rd1)+'<br>倍率: x'+format(this.mult())
            a=a+"<br>花费: "+format(this.cost())+' 重生点数'
            }
            return a },
            unlocked() {return true},
            canAfford() { return player.R.points.gte(this.cost())&&this.unlocked() },
            buy() {
                player.R.points = player.R.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player.R.rd1=player.R.rd1.add(1)
            },
            buyMax() {
					if (!this.canAfford()) return;
					let tempBuy = player.R.points.max(0.5).log(2)
					let target = tempBuy.plus(1).floor();
					player[this.layer].buyables[this.id] = player[this.layer].buyables[this.id].max(target);
			},
        },
        12: {
            title(){text = '2nd Rebirth Dimension'
                    if(options.Chinese) text='第二重生维度'
                text=text+'('+format(getBuyableAmount(this.layer, this.id))+')'
                return text
            },
            cost(x) { a= new Decimal(4).pow(x).times(2)
                    return a
            },
            mult() {a=n(2).pow(getBuyableAmount(this.layer,this.id)).times(tmp.R.allRDmult)
                return a
            },
            effect(x) {return player.R.rd2.times(this.mult())},
            display() {a= "Amount: "+format(player.R.rd2)+'<br>Mult: x'+format(this.mult())
            a=a+"<br>Cost: "+format(this.cost())+' Rebirth Points'
            if(options.Chinese) {a= "数量: "+format(player.R.rd2)+'<br>倍率: x'+format(this.mult())
            a=a+"<br>花费: "+format(this.cost())+' 重生点数'
            }
            return a },
            unlocked() {return true},
            canAfford() { return player.R.points.gte(this.cost())&&this.unlocked() },
            buy() {
                player.R.points = player.R.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player.R.rd2=player.R.rd2.add(1)
            },
            buyMax() {
					if (!this.canAfford()) return;
					let tempBuy = player.R.points.div(2).max(0.25).log(4)
					let target = tempBuy.plus(1).floor();
					player[this.layer].buyables[this.id] = player[this.layer].buyables[this.id].max(target);
			},
        },
        21: {
            title(){text = 'Timewall Gem'
                    if(options.Chinese) text='时间墙宝石'
                text=text+'('+format(getBuyableAmount(this.layer, this.id))+' x '
                text=text+format(tmp.R.gemPower)+' = '+format(getBuyableAmount(this.layer, this.id).times(tmp.R.gemPower))
                text=text+')'
                return text
            },
            cost(x) { a= new Decimal(1)
                    return a
            },
            effect(x) {f=x.times(tmp.R.rpEff).times(0.01)
                a=n(tmp.R.Tgembasiceff[0]).times(player.R.gemassign[0]).add(1)//pt exponent
                b=n(tmp.R.Tgembasiceff[1]).pow(player.R.gemassign[0])//pre-inf boost
                c=n(tmp.R.Tgembasiceff[2]).pow(player.R.gemassign[0])//super-man boost
                d=n(tmp.R.Tgembasiceff[3]).times(player.R.gemassign[0]).min(0.5).toNumber()//qqqe308 exp reduce
                return [a,b,c,d]
            },
            display() {a= "Point Exponent Factory effect x (1+"+format(tmp.R.Tgembasiceff[0],4)+'x'+format(player.R.gemassign[0],0)+')='+format(this.effect()[0],4)
                a=a+"<br>Point Producer base effect and all pre-Inf Timewall gain x "+format(tmp.R.Tgembasiceff[1])+'^'+format(player.R.gemassign[0],0)+'='+format(this.effect()[1])
                a=a+"<br>Pre-Rebirth Super-man speed x "+format(tmp.R.Tgembasiceff[2])+'^'+format(player.R.gemassign[0],0)+'='+format(this.effect()[2])
                a=a+"<br>QqQe308 requirement exponent - "+format(tmp.R.Tgembasiceff[3])+'x'+format(player.R.gemassign[0],0)+'='+format(this.effect()[3])
            if(options.Chinese) {a= "点数指数因子效果 x (1+"+format(tmp.R.Tgembasiceff[0],4)+'x'+format(player.R.gemassign[0],0)+')='+format(this.effect()[0],4)
                a=a+"<br>点数生产器基础效果与无限前所有时间墙获取 x "+format(tmp.R.Tgembasiceff[1])+'^'+format(player.R.gemassign[0],0)+'='+format(this.effect()[1])
                a=a+"<br>重生前超人速度 x "+format(tmp.R.Tgembasiceff[2])+'^'+format(player.R.gemassign[0],0)+'='+format(this.effect()[2])
                a=a+"<br>QqQe308需求指数 - "+format(tmp.R.Tgembasiceff[3])+'x'+format(player.R.gemassign[0],0)+'='+format(this.effect()[3])
            }
            return a },
            unlocked() {return true},
            canAfford() { return player.R.gemPoints.gte(this.cost())&&this.unlocked() },
            buy() {
                player.R.gemPoints = player.R.gemPoints.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
        22: {
            title(){text = 'Infinity Gem'
                    if(options.Chinese) text='无限宝石'
                text=text+'('+format(getBuyableAmount(this.layer, this.id))+' x '
                text=text+format(tmp.R.gemPower)+' = '+format(getBuyableAmount(this.layer, this.id).times(tmp.R.gemPower))
                text=text+')'
                return text
            },
            cost(x) { a= new Decimal(1)
                    return a
            },
            effect(x) {f=x.times(tmp.R.rpEff).times(0.01)
                a=n(tmp.R.Igembasiceff[0]).times(player.R.gemassign[1]).add(1)
                b=n(tmp.R.Igembasiceff[1]).pow(player.R.gemassign[1])
                c=n(tmp.R.Igembasiceff[2]).times(player.R.gemassign[1]).add(1)
                d=n(tmp.R.Igembasiceff[3]).pow(player.R.gemassign[1])
                return [a,b,c,d]
            },
            display() {a= "Infinity Exponent Factory effect x (1+"+format(tmp.R.Igembasiceff[0],4)+'x'+format(player.R.gemassign[1],0)+')='+format(this.effect()[0],4)
                a=a+"<br>Infinity Point and Infinity gain x "+format(tmp.R.Igembasiceff[1])+'^'+format(player.R.gemassign[1],0)+'='+format(this.effect()[1])
                a=a+"<br>Infinity Power effect ^ (1+"+format(tmp.R.Igembasiceff[2],4)+'x'+format(player.R.gemassign[1],0)+')='+format(this.effect()[2],4)
                a=a+"<br>Timewall Power and Q-Upgrade Booster Fragment gain x "+format(tmp.R.Igembasiceff[3])+'x'+format(player.R.gemassign[1],0)+'='+format(this.effect()[3])
            if(options.Chinese) {a= "无限之力指数因子效果 x (1+"+format(tmp.R.Igembasiceff[0],4)+'x'+format(player.R.gemassign[1],0)+')='+format(this.effect()[0],4)
                a=a+"<br>无限点数与无限次数获取 x "+format(tmp.R.Igembasiceff[1])+'^'+format(player.R.gemassign[1],0)+'='+format(this.effect()[1])
                a=a+"<br>无限之力效果 ^ (1+"+format(tmp.R.Igembasiceff[2],4)+'x'+format(player.R.gemassign[1],0)+')='+format(this.effect()[2],4)
                a=a+"<br>时间墙能量与Q-升级增强器碎片获取 x "+format(tmp.R.Igembasiceff[3])+'x'+format(player.R.gemassign[1],0)+'='+format(this.effect()[3])
            }
            return a },
            unlocked() {return player.R.reb.gte(1)},
            canAfford() { return player.R.gemPoints.gte(this.cost())&&this.unlocked()&&player.R.reb.gte(2) },
            buy() {
                player.R.gemPoints = player.R.gemPoints.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            tooltip() {a="Unlocked at 2 Rebirths."
                if(options.Chinese) a="在2次重生后解锁"
                if(player.R.reb.gte(2)) a=''
                return a
            },
        },
        23: {
            title(){text = 'qaqe308 Gem'
                    if(options.Chinese) text='qaqe308宝石'
                text=text+'('+format(getBuyableAmount(this.layer, this.id))+' x '
                text=text+format(tmp.R.gemPower)+' = '+format(getBuyableAmount(this.layer, this.id).times(tmp.R.gemPower))
                text=text+')'
                return text
            },
            cost(x) { a= new Decimal(1)
                    return a
            },
            effect(x) {f=x.times(tmp.R.rpEff).times(0.01)
                a=n(tmp.R.qagembasiceff[0]).pow(player.R.gemassign[2])
                b=n(tmp.R.qagembasiceff[1]).times(player.R.gemassign[2]).add(1)
                c=n(tmp.R.qagembasiceff[2]).times(player.R.gemassign[2]).add(1)
                d=n(tmp.R.qagembasiceff[3]).pow(player.R.gemassign[2])
                return [a,b,c,d]
            },
            display() {a= "Monika Point gain x "+format(tmp.R.qagembasiceff[0],)+'^'+format(player.R.gemassign[2],0)+'='+format(this.effect()[0])
                a=a+"<br>Monika buyable strength x (1+"+format(tmp.R.qagembasiceff[1],4)+'x'+format(player.R.gemassign[2],0)+')='+format(this.effect()[1],4)
                a=a+"<br>Monika Point effect ^ (1+"+format(tmp.R.qagembasiceff[2],4)+'x'+format(player.R.gemassign[2],0)+')='+format(this.effect()[2],4)
                a=a+"<br>qaqe308 requirement / "+format(tmp.R.qagembasiceff[3])+'^'+format(player.R.gemassign[2],0)+'='+format(this.effect()[3])
            if(options.Chinese) {a= "Monika点数获取 x "+format(tmp.R.qagembasiceff[0])+'^'+format(player.R.gemassign[2],0)+'='+format(this.effect()[0])
                a=a+"<br>Monika可购买强度 x (1+"+format(tmp.R.qagembasiceff[1],4)+'x'+format(player.R.gemassign[2],0)+')='+format(this.effect()[1],4)
                a=a+"<br>Monika点数效果 ^ (1+"+format(tmp.R.qagembasiceff[2],4)+'x'+format(player.R.gemassign[2],0)+')='+format(this.effect()[2],4)
                a=a+"<br>qaqe308需求 / "+format(tmp.R.qagembasiceff[3])+'^'+format(player.R.gemassign[2],0)+'='+format(this.effect()[3])
            }
            return a },
            unlocked() {return player.R.reb.gte(2)},
            canAfford() { return player.R.gemPoints.gte(this.cost())&&this.unlocked()&&player.R.reb.gte(3) },
            buy() {
                player.R.gemPoints = player.R.gemPoints.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            tooltip() {a="Unlocked at 3 Rebirths."
                if(options.Chinese) a="在3次重生后解锁"
                if(player.R.reb.gte(3)) a=''
                return a
            },
        },
        24: {
            title(){text = 'Eternity Gem'
                    if(options.Chinese) text='永恒宝石'
                text=text+'('+format(getBuyableAmount(this.layer, this.id))+' x '
                text=text+format(tmp.R.gemPower)+' = '+format(getBuyableAmount(this.layer, this.id).times(tmp.R.gemPower))
                text=text+')'
                return text
            },
            cost(x) { a= new Decimal(1)
                    return a
            },
            effect(x) {f=x.times(tmp.R.rpEff).times(0.01)
                a=n(tmp.R.Egembasiceff[0]).times(player.R.gemassign[3]).add(1)
                b=n(tmp.R.Egembasiceff[1]).pow(player.R.gemassign[3])
                d=n(tmp.R.Egembasiceff[3]).times(player.R.gemassign[3]).add(1)
                c=n(tmp.R.Egembasiceff[2]).pow(player.R.gemassign[3])
                return [a,b,c,d]
            },
            display() {a= "Timeshard Exponent Factory effect x (1+"+format(tmp.R.Egembasiceff[0],4)+'x'+format(player.R.gemassign[3],0)+')='+format(this.effect()[0],4)
                a=a+"<br>Eternity Point and Eternity gain x "+format(tmp.R.Egembasiceff[1])+'^'+format(player.R.gemassign[3],0)+'='+format(this.effect()[1])
                a=a+"<br>DeFe308 requirement / "+format(tmp.R.Egembasiceff[2])+'^'+format(player.R.gemassign[3],0)+'='+format(this.effect()[2])
                a=a+"<br>DeFe308 effect ^ (1+"+format(tmp.R.Egembasiceff[3],4)+'x'+format(player.R.gemassign[3],0)+')='+format(this.effect()[3],4)
            if(options.Chinese) {a= "时间碎片指数因子效果 x (1+"+format(tmp.R.Egembasiceff[0],4)+'x'+format(player.R.gemassign[3],0)+')='+format(this.effect()[0],4)
                a=a+"<br>永恒点数与永恒次数获取 x "+format(tmp.R.Egembasiceff[1])+'^'+format(player.R.gemassign[3],0)+'='+format(this.effect()[1])
                a=a+"<br>DeFe308需求 / "+format(tmp.R.Egembasiceff[2])+'^'+format(player.R.gemassign[3],0)+'='+format(this.effect()[2])
                a=a+"<br>DeFe308效果 (1+"+format(tmp.R.Egembasiceff[3],4)+'x'+format(player.R.gemassign[3],0)+')='+format(this.effect()[3],4)
            }
            return a },
            unlocked() {return player.R.reb.gte(3)},
            canAfford() { return player.R.gemPoints.gte(this.cost())&&this.unlocked()&&player.R.reb.gte(4) },
            buy() {
                player.R.gemPoints = player.R.gemPoints.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            tooltip() {a="Unlocked at 4 Rebirths."
                if(options.Chinese) a="在4次重生后解锁"
                if(player.R.reb.gte(4)) a=''
                return a
            },
        },
    },
    milestones:{
    },
    challenges: {
    },
    grid: {
    rows: 1, // If these are dynamic make sure to have a max value as well!
    cols() {return player.R.reb.min(6).floor().toNumber()},
    maxCols: 6,
    getStartData(id) {
        return 0
    },
    getUnlocked(id) { // Default
        return true
    },
    getCanClick(data, id) {
        for (let i = 0; i < 7; i++) {
            if(id == i+101&&tmp.R.freeGem.gt(0)) return true
        }
    },
    getEffect(data, id){return n(0)
    },
    onClick(data, id) { 
        if(tmp.R.freeGem.gt(0)) player.R.gemassign[id-101]=player.R.gemassign[id-101].add(1)
    },
    getDisplay(data, id) {
        let c=['T','I','Qa','E','CF','Li'];
        for (i = 0; i < 7; i++) {
            if(id == i+101){a='<h2>'+c[i]+':'+format(player.R.gemassign[i],0)+'</h2>'
            return a}
        }
    }},
    effectDescription(){return "<h2 style='color: #4abd13; text-shadow: 0 0 3px #c2b280'>"+format(player.R.gemPoints)+"</h2> Gem Points and <h2 style='color: #4abd13; text-shadow: 0 0 3px #c2b280'>"+format(player.R.shard)+"</h2> Rebirth Shards"},
    rebTip(){a='You have gone Rebirth '+format(player.R.reb)+' times.<br/>'
        a=a+'You have spent '+formatTime(player.R.resetTime)+' in this Rebirth.<br/>'
        a=a+'Your best Rebirth time is '+formatTime(player.R.bestTime)+'. (The first Rebirth is not counted in)<br/>'
        a=a+'You will gain '+format(tmp.R.rebGain)+' Rebirth(s) on reset.<br>'
        if(options.Chinese){a='你已经重生了'+format(player.R.reb)+'次<br/>'
        a=a+'你在本次重生中花费了'+formatTime(player.R.resetTime)+'<br/>'
        a=a+'你最快的重生时间为'+formatTime(player.R.bestTime)+'(第一次重生不计入)<br/>'
        a=a+'在重生后，你将获得'+format(tmp.R.rebGain)+'次重生次数<br>'}
        return a
    },
    rdTip(){a="You have <h3 style='color: #4abd13; text-shadow: 0 0 3px #c2b280'>"+format(player.R.rPower)+"</h3> Rebirth Power, providing "+format(tmp.R.rpEff)+" free Upgrade Points and add "+format(tmp.R.rpEff)+"% to gem power."
        a=a+'<br>You are gaining '+format(buyableEffect('R',11))+' Rebirth Power per second.'
        if(options.Chinese){a="你有 <h3 style='color: #4abd13; text-shadow: 0 0 3px #c2b280'>"+format(player.R.rPower)+"</h3>重生之力，提供"+format(tmp.R.rpEff)+"个免费的升级点数并使宝石之力+"+format(tmp.R.rpEff)+"%"
            a=a+'<br>你每秒获取'+format(buyableEffect('R',11))+'重生之力'
        }
        return a
    },
    gemTip(){a="You can spend your Gem Points on your gems to get verious boosts to your progress."
        a=a+'<br>Gem Power: '+format(tmp.R.gemPower.times(100))+'%'
        if(options.Chinese){a="你可以将宝石点数花费在你的宝石上来获得各种各样的加成。"
            a=a+'<br>宝石能量: '+format(tmp.R.gemPower.times(100))+'%'
        }
        return a
    },
    allRDmult(){a=n(1)
        return a
    },
    rpEff(){a=player.R.rPower.max(1).log(2)
        return a
    },
    gemPower(){a=tmp.R.rpEff.times(0.01)
        return a
    },
    rebEff(){a=player.R.reb.add(1)//IP
        b=player.R.reb.add(1)//Etr
        c=player.R.reb.times(0.5).add(1)//EP
        d=player.R.reb.add(1).pow(0.5)//DP
        return [a,b,c,d]
    },
    gemTip2(){a="Rebirth bonus:"
        a=a+'<br>IP gain x'+format(tmp.R.rebEff[0])
        a=a+'<br>Eternity gain x'+format(tmp.R.rebEff[1])
        a=a+'<br>EP gain x'+format(tmp.R.rebEff[2])
        a=a+'<br>Dilation Point gain x'+format(tmp.R.rebEff[3])
        a=a+'<br><br>You have '+format(tmp.R.freeGem,0)+' free Gems available. (+1 for each of the first 3 Rebirths) You can assign them here:'
        if(options.Chinese){a="重生奖励"
        a=a+'<br>无限点数获取x'+format(tmp.R.rebEff[0])
        a=a+'<br>永恒次数获取x'+format(tmp.R.rebEff[1])
        a=a+'<br>永恒点数获取x'+format(tmp.R.rebEff[2])
        a=a+'<br>膨胀点数获取x'+format(tmp.R.rebEff[3])
        a=a+'<br><br>你有'+format(tmp.R.freeGem,0)+'个未使用的宝石 (前三次重生每次+1) ，你可以在这里分配它们:'
        }
        return a
    },
    Tgembasiceff(){f=getBuyableAmount(this.layer,21).times(tmp.R.rpEff).times(0.01)
                a=f.times(10).add(1).log(10).add(1).log(10).div(50)//pt exponent+
                b=n(10).pow(f.times(10).add(1).log(10).add(1).pow(2).sub(1))//pre-inf boost
                c=f.times(10).add(1).pow(2)//super-man boost
                d=f.times(10).add(1).log(10).add(1).log(10).pow(2).div(100)//qqqe308 exp reduce
        return [a,b,c,d]},
    Igembasiceff(){f=getBuyableAmount(this.layer,22).times(tmp.R.rpEff).times(0.01)
                a=f.times(10).add(1).log(10).add(1).log(10).div(25)
                b=f.times(10).add(1)
                c=f.times(10).add(1).log(10).add(1).log(10).div(10)
                d=f.times(10).add(1).pow(0.5)
        return [a,b,c,d]},
    qagembasiceff(){f=getBuyableAmount(this.layer,23).times(tmp.R.rpEff).times(0.01)
                a=f.times(10).add(1)
                b=f.times(10).add(1).log(10).add(1).log(10).times(0.01).add(f.min(1).div(1000))
                c=f.times(10).add(1).log(10).add(1).log(10).div(20)
                d=f.times(10).add(1).pow(10)
        return [a,b,c,d]},
    Egembasiceff(){f=getBuyableAmount(this.layer,24).times(tmp.R.rpEff).times(0.01)
                a=f.times(10).add(1).log(10).add(1).log(10).div(25)
                b=f.times(10).add(1).pow(0.5)
                c=f.times(10).add(1).log(10).add(1).log(10).add(1)
                d=f.times(10).add(1).log(10).add(1).log(2).div(30)
        return [a,b,c,d]},
    totalGem(){a=player.R.reb.min(3)
        if(hasUpgrade('R',113)) a=a.add(1)
        a=a.floor()
        return a
    },
    freeGem(){a=tmp.R.totalGem
        for(i=0;i<6;i++){
            a=a.sub(player.R.gemassign[i])
        }
        return a
    },
})