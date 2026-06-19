import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code, 
  Palette, 
  Type, 
  Copy, 
  Check, 
  FileCode, 
  Layers, 
  Cpu, 
  Sparkles,
  Search,
  BookOpen
} from 'lucide-react';

export default function WpfSpecPanel() {
  const [activeTab, setActiveTab] = useState<'colors' | 'cards' | 'buttons' | 'progress' | 'wizard'>('colors');
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const triggerCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => {
      setCopiedSnippetId(null);
    }, 2000);
  };

  const SNIPPETS = {
    colors: {
      title: "Brush & Palette Resources",
      desc: "Paste this directly into your App.xaml ResourceDictionary to initialize the Windows 11 Fluent dark palette.",
      xaml: `<!-- App.xaml ResourceDictionary -->
<ResourceDictionary xmlns="http://schemas.microsoft.com/winfx/2000/xaml/presentation"
                    xmlns:x="http://schemas.microsoft.com/winfx/2000/xaml">
    
    <!-- Core Background Brushes -->
    <SolidColorBrush x:Key="WindowBackgroundBrush" Color="#0D0E12" />
    <SolidColorBrush x:Key="PanelBackgroundBrush" Color="#1A1C24" Opacity="0.7" />
    <SolidColorBrush x:Key="PanelBorderBrush" Color="#33FFFFFF" /> <!-- White with opacity -->
    
    <!-- Accent Color Palette (Hadi Blue) -->
    <Color x:Key="AccentColor">#0078D4</Color>
    <SolidColorBrush x:Key="AccentBrush" Color="{StaticResource AccentColor}" />
    <SolidColorBrush x:Key="AccentHoverBrush" Color="#1085E0" />
    
    <!-- Neutral Text Shades -->
    <SolidColorBrush x:Key="TextPrimaryBrush" Color="#FFFFFF" />
    <SolidColorBrush x:Key="TextSecondaryBrush" Color="#A3A3A3" />
    <SolidColorBrush x:Key="TextMutedBrush" Color="#666666" />
    
    <!-- Status Brushes -->
    <SolidColorBrush x:Key="StatusReadyBrush" Color="#10B981" />
    <SolidColorBrush x:Key="StatusWarningBrush" Color="#F59E0B" />
    <SolidColorBrush x:Key="StatusErrorBrush" Color="#EF4444" />
</ResourceDictionary>`
    },
    cards: {
      title: "Fluent Card & Grid Template",
      desc: "A reusable Border Card showcasing WPF grids, shadow effects, and rounded curves.",
      xaml: `<!-- Custom Card Wrapper with Drop Shadow -->
<Border CornerRadius="8" 
        Background="{StaticResource PanelBackgroundBrush}" 
        BorderBrush="{StaticResource PanelBorderBrush}" 
        BorderThickness="1" 
        Margin="10" 
        Padding="16">
    <Border.Effect>
        <DropShadowEffect BlurRadius="15" 
                          Direction="-90" 
                          ShadowDepth="2" 
                          Color="#000000" 
                          Opacity="0.3"/>
    </Border.Effect>
    
    <Grid>
        <Grid.RowDefinitions>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="*"/>
            <RowDefinition Height="Auto"/>
        </Grid.RowDefinitions>
        
        <!-- Header Row -->
        <TextBlock Grid.Row="0" 
                   Text="Python Anaconda Sandbox" 
                   FontFamily="Segoe UI" 
                   FontWeight="SemiBold" 
                   FontSize="14" 
                   Foreground="{StaticResource TextPrimaryBrush}"/>
                   
        <!-- Subtitle -->
        <TextBlock Grid.Row="1" 
                   Text="C:\\HadiWorkspaces\\python-env" 
                   FontFamily="Consolas" 
                   FontSize="11" 
                   Foreground="{StaticResource TextSecondaryBrush}" 
                   Margin="0,4,0,12"/>
                   
        <!-- Interactive Toolchain Tags items -->
        <StackPanel Grid.Row="2" Orientation="Horizontal" Margin="0,0,0,16">
            <Border Background="#1C1D25" CornerRadius="4" Padding="6,2" Margin="0,0,4,0">
                <TextBlock Text="Python" FontSize="10" Foreground="#A3A3A3" FontFamily="Consolas"/>
            </Border>
            <Border Background="#1C1D25" CornerRadius="4" Padding="6,2">
                <TextBlock Text="pip" FontSize="10" Foreground="#A3A3A3" FontFamily="Consolas"/>
            </Border>
        </StackPanel>
        
        <!-- Action Row -->
        <DockPanel Grid.Row="3" LastChildFill="False">
            <Button Content="Launch" 
                    Style="{StaticResource FluentAccentButton}" 
                    DockPanel.Dock="Right" 
                    Width="80" 
                    Height="28"/>
        </DockPanel>
    </Grid>
</Border>`
    },
    buttons: {
      title: "Interactive Accent Button Style",
      desc: "Fully-fleshed hover-trigger control template for WPF. Mimics our sleek accent animation curves.",
      xaml: `<Style x:Key="FluentAccentButton" TargetType="Button">
    <Setter Property="Background" Value="{StaticResource AccentBrush}"/>
    <Setter Property="Foreground" Value="{StaticResource TextPrimaryBrush}"/>
    <Setter Property="FontFamily" Value="Segoe UI"/>
    <Setter Property="FontWeight" Value="Medium"/>
    <Setter Property="FontSize" Value="12"/>
    <Setter Property="BorderThickness" Value="0"/>
    <Setter Property="FocusVisualStyle" Value="{Null}"/>
    <Setter Property="Template">
        <Setter.Value>
            <ControlTemplate TargetType="Button">
                <Border x:Name="border" 
                        Background="{TemplateBinding Background}" 
                        CornerRadius="6" 
                        Padding="12,6">
                    <ContentPresenter HorizontalAlignment="Center" 
                                      VerticalAlignment="Center"/>
                </Border>
                <ControlTemplate.Triggers>
                    <!-- Hover Effect Trigger -->
                    <Trigger Property="IsMouseOver" Value="True">
                        <Setter TargetName="border" Property="Background" Value="{StaticResource AccentHoverBrush}"/>
                        <Setter Property="Cursor" Value="Hand"/>
                    </Trigger>
                    <!-- Press Effect Trigger -->
                    <Trigger Property="IsPressed" Value="True">
                        <Setter TargetName="border" Property="Background" Value="#005A9E"/>
                    </Trigger>
                </ControlTemplate.Triggers>
            </ControlTemplate>
        </Setter.Value>
    </Setter>
</Style>`
    },
    progress: {
      title: "Win11 Accent Progress Bar Style",
      desc: "Customize the standard WPF ProgressBar to use thin rounded pipes with pulsing glow colors.",
      xaml: `<Style x:Key="FluentProgressBar" TargetType="ProgressBar">
    <Setter Property="Height" Value="6"/>
    <Setter Property="Background" Value="#222222"/>
    <Setter Property="BorderThickness" Value="0"/>
    <Setter Property="Template">
        <Setter.Value>
            <ControlTemplate TargetType="ProgressBar">
                <Grid x:Name="TemplateRoot">
                    <!-- Track pipe -->
                    <Border CornerRadius="3" 
                            Background="{TemplateBinding Background}" 
                            BorderThickness="0"/>
                    <!-- Indicator pipeline -->
                    <Decorator x:Name="PART_Indicator" HorizontalAlignment="Left">
                        <Grid>
                            <Border x:Name="IndicatorBorder" 
                                    CornerRadius="3" 
                                    Background="{StaticResource AccentBrush}"/>
                        </Grid>
                    </Decorator>
                </Grid>
            </ControlTemplate>
        </Setter.Value>
    </Setter>
</Style>`
    },
    wizard: {
      title: "Wizard Step Indication Grid",
      desc: "A neat grid layout showcasing how to implement step states and indicators in WPF views.",
      xaml: `<Grid Margin="0,0,0,24">
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="Auto"/>
        <ColumnDefinition Width="*"/>
        <ColumnDefinition Width="Auto"/>
        <ColumnDefinition Width="*"/>
        <ColumnDefinition Width="Auto"/>
    </Grid.ColumnDefinitions>
    
    <!-- Step 1 Badge -->
    <Border Grid.Column="0" Width="32" Height="32" CornerRadius="16" 
            Background="{StaticResource AccentBrush}" 
            BorderThickness="0">
        <TextBlock Text="1" Foreground="#FFFFFF" FontWeight="SemiBold" 
                   HorizontalAlignment="Center" VerticalAlignment="Center"/>
    </Border>
    
    <!-- Step 1-2 Grid Line -->
    <Separator Grid.Column="1" Background="#33FFFFFF" 
               VerticalAlignment="Center" Margin="10,0"/>
               
    <!-- Step 2 Badge -->
    <Border Grid.Column="2" Width="32" Height="32" CornerRadius="16" 
            Background="#1A1C24" 
            BorderBrush="{StaticResource PanelBorderBrush}" 
            BorderThickness="1">
        <TextBlock Text="2" Foreground="#888888" 
                   HorizontalAlignment="Center" VerticalAlignment="Center"/>
    </Border>
    
    <!-- Step 2-3 Grid Line -->
    <Separator Grid.Column="3" Background="#33FFFFFF" 
               VerticalAlignment="Center" Margin="10,0"/>
               
    <!-- Step 3 Badge -->
    <Border Grid.Column="4" Width="32" Height="32" CornerRadius="16" 
            Background="#1A1C24" 
            BorderBrush="{StaticResource PanelBorderBrush}" 
            BorderThickness="1">
        <TextBlock Text="3" Foreground="#888888" 
                   HorizontalAlignment="Center" VerticalAlignment="Center"/>
    </Border>
</Grid>`
    }
  };

  const currentSnippet = SNIPPETS[activeTab];

  return (
    <div className="space-y-6">
      
      {/* Intro Spec Info */}
      <div className="p-6 rounded-2xl glass-panel shadow-sm relative overflow-hidden">
        <div className="flex gap-3.5 relative z-10">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 shrink-0">
            <BookOpen className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
              WPF & XAML Design Companion <Sparkles className="w-4 h-4 text-indigo-400" />
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Every detail in this web dashboard prototype maps cleanly to robust WPF / XAML implementations. Inspect modular classes, typography definitions, and customize visual triggers for native windows layouts.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs list inside spec companion */}
      <div className="flex flex-col sm:flex-row gap-4">
        
        {/* Left selector menu */}
        <div className="sm:w-1/4 flex flex-row sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 font-mono text-xs border-b sm:border-b-0 sm:border-r border-white/5 pr-0 sm:pr-4">
          {[
            { id: 'colors', label: 'Color Brushes', icon: Palette },
            { id: 'cards', label: 'Border Cards', icon: Layers },
            { id: 'buttons', label: 'Accent Buttons', icon: Code },
            { id: 'progress', label: 'Progress Pipes', icon: Cpu },
            { id: 'wizard', label: 'Wizard Layout', icon: FileCode },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-left transition-all whitespace-nowrap cursor-pointer ${
                  isActive 
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/20 font-bold' 
                    : 'text-neutral-450 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {tab.label}
              </button>
            )
          })}
        </div>

        {/* Right XAML rendering window */}
        <div className="sm:w-3/4 flex flex-col space-y-3 min-w-0">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono text-indigo-300">{currentSnippet.title}</h4>
              <p className="text-[11px] text-neutral-400 mt-1 leading-snug">{currentSnippet.desc}</p>
            </div>
            
            <button 
              onClick={() => triggerCopy(activeTab, currentSnippet.xaml)}
              className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-semibold rounded-xl border border-white/10 flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              id="spec-copy-btn"
            >
              {copiedSnippetId === activeTab ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-neutral-300" /> <span>Copy XAML</span>
                </>
              )}
            </button>
          </div>

          {/* Code Viewer View */}
          <div className="relative rounded-2xl bg-black/45 border border-white/10 p-4 font-mono text-[11px] text-neutral-305 overflow-x-auto shadow-inner select-all leading-relaxed max-h-[400px]">
            <pre className="whitespace-pre">{currentSnippet.xaml}</pre>
          </div>

          {/* Layout suggestions block */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-xs">
            <span className="text-[10px] font-bold font-mono text-neutral-500 uppercase">WPF ARCHITECT TECHNICAL RECOMMENDATION:</span>
            <ul className="list-disc pl-4 space-y-1 text-neutral-400 leading-normal">
              {activeTab === 'colors' && (
                <>
                  <li>Place brushes inside a <code className="font-mono text-neutral-300">MergedDictionaries</code> container within <code className="font-mono text-neutral-300">App.xaml</code> for application-wide scope.</li>
                  <li>Bind colors dynamically with <code className="font-mono text-neutral-300">DynamicResource</code> if supporting secondary themes, otherwise preference <code className="font-mono text-neutral-300">StaticResource</code> for runtime drawing acceleration.</li>
                </>
              )}
              {activeTab === 'cards' && (
                <>
                  <li>Use <code className="font-mono text-neutral-300">Grid</code> elements for inner content layout coordinates instead of stacked nested <code className="font-mono text-neutral-300">StackPanels</code> to maximize GPU rendering performance.</li>
                  <li>Bound dynamic heights dynamically by utilizing proportional rows <code className="font-mono text-neutral-300">Height="*"</code> and auto-fitting heights <code className="font-mono text-neutral-300">Height="Auto"</code>.</li>
                </>
              )}
              {activeTab === 'buttons' && (
                <>
                  <li>Ensure <code className="font-mono text-neutral-300">FocusVisualStyle="{ '{Null}' }"</code> is toggled, removing the generic Windows dotted outline on interactive clicks.</li>
                  <li>Override the native <code className="font-mono text-neutral-300">ControlTemplate</code> rather than customizing visual margins directly to maintain robust button triggers.</li>
                </>
              )}
              {activeTab === 'progress' && (
                <>
                  <li>Keep progress durations smooth by bindings progress changes via double values asynchronously in secondary threads.</li>
                  <li>Inject styling effects directly in resource bindings to avoid performance bloating.</li>
                </>
              )}
              {activeTab === 'wizard' && (
                <>
                  <li>Implement the steps navigation container as interactive <code className="font-mono text-neutral-300">UserControl</code> templates within a central WPF <code className="font-mono text-neutral-300">ContentControl</code>.</li>
                  <li>Trigger steps using standard MVVM Command patterns matching corresponding step indices.</li>
                </>
              )}
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
}
